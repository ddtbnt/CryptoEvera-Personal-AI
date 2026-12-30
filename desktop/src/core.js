'use strict';
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const TEXT_EXT = new Set(['.txt','.md','.markdown','.csv','.json','.html','.htm','.xml','.log','.yml','.yaml']);
const OFFICE_EXT = new Set(['.docx','.xlsx','.pptx']);
const SUPPORTED_EXT = new Set([...TEXT_EXT, ...OFFICE_EXT, '.pdf']);
const SKIP_DIRS = new Set(['.git','node_modules','.cryptoevera','dist','build','__pycache__']);

function normalizeText(s='') {
  return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();
}
function tokens(s='') { return normalizeText(s).split(/[^a-z0-9]+/).filter(t=>t.length>1); }
function formatBytes(n=0) {
  if (!Number.isFinite(n)) return 'Không rõ';
  const u=['B','KB','MB','GB','TB']; let i=0; while(n>=1024&&i<u.length-1){n/=1024;i++;}
  return `${n.toFixed(i?1:0)} ${u[i]}`;
}
function recognize(filePath, head=Buffer.alloc(0)) {
  const ext=path.extname(filePath).toLowerCase();
  const sig=[];
  let kind='unknown', confidence=0.25;
  if (head.subarray(0,4).toString()==='%PDF') { kind='pdf'; confidence=.98; sig.push('signature:PDF'); }
  else if (head[0]===0x50&&head[1]===0x4b) { kind=OFFICE_EXT.has(ext)?ext.slice(1):'zip'; confidence=OFFICE_EXT.has(ext)?.92:.75; sig.push('signature:ZIP/container'); }
  else if (TEXT_EXT.has(ext)) { kind=ext.slice(1)==='markdown'?'md':ext.slice(1); confidence=.8; sig.push(`extension:${kind}`); }
  else if (ext) { kind=ext.slice(1); sig.push(`extension:${kind}`); }
  const conflict=(ext==='.pdf'&&head.subarray(0,4).toString()!=='%PDF')||(OFFICE_EXT.has(ext)&&!(head[0]===0x50&&head[1]===0x4b));
  if (conflict) confidence=.45;
  const ops=[];
  if (!conflict&&(SUPPORTED_EXT.has(ext)||kind==='pdf')) ops.push('Xem trước','Trích xuất chữ','Tìm kiếm','Đưa vào Context Package','Hỏi trong chat');
  else ops.push('Xem thông tin file');
  return {kind,confidence,evidence:sig,conflict,operations:ops,supported:ops.length>1};
}
function stripXml(xml='') {
  return xml.replace(/<[^>]+>/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/\s+/g,' ').trim();
}
function readZipEntries(buf) {
  const entries=new Map();
  let eocd=-1;
  for(let i=buf.length-22;i>=Math.max(0,buf.length-66000);i--){ if(buf.readUInt32LE(i)===0x06054b50){eocd=i;break;} }
  if(eocd<0) return entries;
  const count=buf.readUInt16LE(eocd+10); let off=buf.readUInt32LE(eocd+16);
  for(let n=0;n<count&&off+46<=buf.length;n++){
    if(buf.readUInt32LE(off)!==0x02014b50) break;
    const method=buf.readUInt16LE(off+10), compSize=buf.readUInt32LE(off+20);
    const nameLen=buf.readUInt16LE(off+28), extraLen=buf.readUInt16LE(off+30), commentLen=buf.readUInt16LE(off+32);
    const localOff=buf.readUInt32LE(off+42);
    const name=buf.subarray(off+46,off+46+nameLen).toString('utf8');
    if(localOff+30<=buf.length&&buf.readUInt32LE(localOff)===0x04034b50){
      const ln=buf.readUInt16LE(localOff+26), le=buf.readUInt16LE(localOff+28);
      const data=buf.subarray(localOff+30+ln+le,localOff+30+ln+le+compSize);
      try{ entries.set(name, method===8?zlib.inflateRawSync(data):Buffer.from(data)); }catch{}
    }
    off+=46+nameLen+extraLen+commentLen;
  }
  return entries;
}
function extractOffice(buf, ext) {
  const entries=readZipEntries(buf); const parts=[];
  for(const [name,data] of entries){
    const keep = ext==='.docx' ? /^word\/(document|header\d*|footer\d*)\.xml$/.test(name)
      : ext==='.xlsx' ? /^xl\/(sharedStrings|worksheets\/sheet\d+)\.xml$/.test(name)
      : /^ppt\/slides\/slide\d+\.xml$/.test(name);
    if(keep) parts.push(stripXml(data.toString('utf8')));
  }
  return parts.join('\n\n').trim();
}
function extractPdf(buf) {
  const chunks=[]; const raw=buf.toString('latin1');
  const streamRe=/stream\r?\n([\s\S]*?)\r?\nendstream/g; let m;
  const decodeLiteral=s=>s.replace(/\\([nrtbf()\\])/g,(x,c)=>({n:'\n',r:'\r',t:'\t',b:'\b',f:'\f','(':'(',')':')','\\':'\\'}[c]||c));
  const harvest=text=>{
    const lit=/\((?:\\.|[^\\)])*\)\s*Tj/g; let x;
    while((x=lit.exec(text))) chunks.push(decodeLiteral(x[0].slice(1,x[0].lastIndexOf(')'))));
    const arr=/\[((?:\\.|[^\]])*)\]\s*TJ/g;
    while((x=arr.exec(text))){ const inner=/\((?:\\.|[^\\)])*\)/g; let y; const p=[]; while((y=inner.exec(x[1]))) p.push(decodeLiteral(y[0].slice(1,-1))); if(p.length)chunks.push(p.join('')); }
  };
  while((m=streamRe.exec(raw))){
    const data=Buffer.from(m[1],'latin1');
    try{ harvest(zlib.inflateSync(data).toString('latin1')); }catch{ harvest(m[1]); }
  }
  if(!chunks.length) harvest(raw);
  return chunks.join('\n').replace(/[ \t]+/g,' ').trim();
}
function extractText(filePath, buf) {
  const ext=path.extname(filePath).toLowerCase();
  if(OFFICE_EXT.has(ext)) return extractOffice(buf,ext);
  if(ext==='.pdf') return extractPdf(buf);
  let text=buf.toString('utf8');
  if(ext==='.html'||ext==='.htm') text=stripXml(text.replace(/<script[\s\S]*?<\/script>/gi,' ').replace(/<style[\s\S]*?<\/style>/gi,' '));
  return text.trim();
}
function scanWorkspace(root, limit=2000) {
  const files=[];
  const walk=(dir,depth=0)=>{
    if(depth>8||files.length>=limit) return;
    let items=[]; try{items=fs.readdirSync(dir,{withFileTypes:true});}catch{return;}
    for(const item of items){
      if(files.length>=limit) break;
      if(item.name.startsWith('.')&&item.name!=='.cryptoevera') continue;
      const full=path.join(dir,item.name);
      if(item.isDirectory()){ if(!SKIP_DIRS.has(item.name)) walk(full,depth+1); continue; }
      if(!item.isFile()) continue;
      let st; try{st=fs.statSync(full);}catch{continue;}
      let head=Buffer.alloc(0); try{const fd=fs.openSync(full,'r'); head=Buffer.alloc(Math.min(512,st.size)); fs.readSync(fd,head,0,head.length,0); fs.closeSync(fd);}catch{}
      const rec=recognize(full,head);
      let text='';
      if(rec.supported&&st.size<=25*1024*1024){ try{text=extractText(full,fs.readFileSync(full)).slice(0,250000);}catch(e){text='';} }
      files.push({id:Buffer.from(path.relative(root,full)).toString('base64url'),name:item.name,rel:path.relative(root,full),path:full,size:st.size,modifiedAt:st.mtime.toISOString(),...rec,text});
    }
  };
  walk(root);
  return files.sort((a,b)=>a.rel.localeCompare(b.rel,'vi'));
}
function searchFiles(files, query, limit=20) {
  const q=tokens(query); if(!q.length) return [];
  const phrase=normalizeText(query).trim();
  return files.map(f=>{
    const hay=normalizeText(`${f.name} ${f.rel} ${f.text||''}`);
    let score=0; for(const t of q){ if(normalizeText(f.name).includes(t))score+=8; score+=(hay.split(t).length-1); }
    if(phrase&&hay.includes(phrase))score+=20;
    let snippet='';
    if(score&&f.text){ const idx=normalizeText(f.text).indexOf(q[0]); const start=Math.max(0,idx-140); snippet=f.text.slice(start,start+420).replace(/\s+/g,' '); }
    return {...f,score,snippet};
  }).filter(f=>f.score>0).sort((a,b)=>b.score-a.score).slice(0,limit);
}
function redact(text='') {
  let count=0;
  const patterns=[
    [/\b(sk-[A-Za-z0-9_-]{16,}|ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,})\b/g,'[REDACTED_API_KEY]'],
    [/\b(password|passwd|pwd|api[_-]?key|secret|token)\s*[:=]\s*[^\s,;]+/gi,'$1=[REDACTED]'],
    [/-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*?-----END [A-Z ]*PRIVATE KEY-----/g,'[REDACTED_PRIVATE_KEY]'],
    [/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g,'[REDACTED_EMAIL]'],
    [/(?:[A-Za-z]:\\|\/home\/|\/Users\/)[^\s"']+/g,'[REDACTED_PATH]']
  ];
  let out=String(text);
  for(const [re,repl] of patterns) out=out.replace(re,(...a)=>{count++;return repl.includes('$1')?repl.replace('$1',a[1]):repl;});
  return {text:out,count};
}
function buildContextPackage({workspaceName,files,question=''}) {
  const lines=[`# CryptoEvera Context Package`,`Workspace: ${workspaceName}`,`Created: ${new Date().toISOString()}`,question?`Question: ${question}`:'','## Files'];
  let redactions=0;
  for(const f of files){
    const r=redact((f.text||'').slice(0,30000)); redactions+=r.count;
    lines.push('',`### ${f.rel}`,`Type: ${f.kind} · Size: ${formatBytes(f.size)}`,'',r.text||'[Không trích xuất được chữ]');
  }
  lines.push('','---','Generated locally by CryptoEvera Personal AI. Review before sharing; redaction does not guarantee zero leakage.');
  return {markdown:lines.filter((x,i,a)=>x!==''||a[i-1]!=='').join('\n'),redactions};
}
function modelAdvice({ramTotalGB,ramFreeGB,diskFreeGB}) {
  if(ramFreeGB<3||diskFreeGB<5) return {level:'Chưa nên chạy model local',detail:'RAM trống hoặc ổ đĩa còn thấp. Hãy đóng bớt ứng dụng, giải phóng ổ đĩa; workspace và tìm kiếm vẫn dùng bình thường.'};
  if(ramFreeGB<6) return {level:'Model rất nhỏ, thận trọng',detail:'Chỉ cân nhắc model 1–3B lượng tử hóa, context ngắn, sau khi kiểm tra runtime thật.'};
  if(ramFreeGB<12) return {level:'Model nhỏ có thể khả thi',detail:'Model 3–7B lượng tử hóa có thể thử với context vừa phải; vẫn cần đo runtime và GPU backend.'};
  return {level:'Có dư địa thử model local',detail:'Có thể thử model 7B lượng tử hóa; kết luận cuối vẫn dựa trên runtime probe, không chỉ dung lượng RAM.'};
}
module.exports={normalizeText,tokens,formatBytes,recognize,extractText,scanWorkspace,searchFiles,redact,buildContextPackage,modelAdvice,SUPPORTED_EXT};
