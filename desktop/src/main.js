'use strict';
const {app,BrowserWindow,ipcMain,dialog,shell} = require('electron');
const fs=require('fs'); const path=require('path'); const os=require('os'); const crypto=require('crypto');
const core=require('./core'); const intel=require('./intelligence');

let win=null;
let state={workspacePath:'',conversations:[],activeConversationId:'',settings:{theme:'dark',profile:'balanced',aiEndpoint:'',aiModel:'',workProfile:'document',selectedModelId:'',wizardDone:false},modelConfig:{}};
let files=[]; let jobs=[]; let jobSeq=0;
const stateFile=()=>path.join(app.getPath('userData'),'state.json');
function loadState(){ try{state={...state,...JSON.parse(fs.readFileSync(stateFile(),'utf8'))};}catch{} }
function saveState(){ fs.mkdirSync(path.dirname(stateFile()),{recursive:true}); fs.writeFileSync(stateFile(),JSON.stringify(state,null,2)); }
function publicFiles(){ return files.map(({text,...f})=>({...f,hasText:Boolean(text),excerpt:(text||'').slice(0,240)})); }
function snapshot(){ return {workspacePath:state.workspacePath,workspaceName:state.workspacePath?path.basename(state.workspacePath):'',files:publicFiles(),conversations:state.conversations,activeConversationId:state.activeConversationId,settings:state.settings,modelConfig:state.modelConfig||{},jobs:jobs.map(({_run,cancelled,...j})=>j)}; }
function emit(){ if(win&&!win.isDestroyed()) win.webContents.send('state:changed',snapshot()); }
function addJob(type,label,run){
  const job={id:++jobSeq,type,label,status:'queued',progress:0,detail:'',createdAt:new Date().toISOString(),cancelled:false};
  jobs.unshift(job); jobs=jobs.slice(0,50); emit();
  job._run=async()=>{ job.status='running'; job.progress=10; emit();
    try{ const detail=await run(job); if(job.cancelled){job.status='cancelled';}else{job.status='completed';job.progress=100;job.detail=detail||'Hoàn tất';} }
    catch(e){ job.status=job.cancelled?'cancelled':'failed'; job.detail=String(e.message||e); }
    emit(); };
  setImmediate(job._run); return job;
}
async function scanCurrent(job){
  if(!state.workspacePath) {files=[];return 'Chưa mở workspace';}
  if(job)job.progress=40;
  files=core.scanWorkspace(state.workspacePath);
  if(job&&job.cancelled) throw new Error('Đã hủy');
  emit(); return `Đã nhận diện ${files.length} file`;
}
function ensureConversation(){
  let c=state.conversations.find(x=>x.id===state.activeConversationId);
  if(!c){ c={id:crypto.randomUUID(),title:'Cuộc trò chuyện mới',messages:[],createdAt:new Date().toISOString()}; state.conversations.unshift(c); state.activeConversationId=c.id; }
  return c;
}
async function hardware(){
  const total=os.totalmem(), free=os.freemem();
  let diskFree=0,diskTotal=0;
  try{ const s=fs.statfsSync(state.workspacePath||os.homedir()); diskFree=s.bavail*s.bsize; diskTotal=s.blocks*s.bsize; }catch{}
  let gpu='Chưa kiểm chứng'; let gpuEvidence='Chưa probe backend tăng tốc';
  try{ const info=await app.getGPUInfo('basic'); const dev=(info.gpuDevice||[])[0];
    if(dev){ gpu=dev.deviceString||`GPU vendor ${dev.vendorId||'không rõ'}`; gpuEvidence='Thiết bị được hệ điều hành báo cáo; backend AI chưa được probe'; }
  }catch{}
  const cpus=os.cpus();
  const data={os:`${os.type()} ${os.release()}`,arch:os.arch(),cpu:cpus[0]?.model||'Không rõ',cores:cpus.length,
    ramTotalGB:total/1e9,ramFreeGB:free/1e9,diskFreeGB:diskFree/1e9,diskTotalGB:diskTotal/1e9,gpu,gpuEvidence};
  data.advice=core.modelAdvice(data); return data;
}
async function aiStatus(){
  const {aiEndpoint,aiModel}=state.settings;
  if(!aiEndpoint) return {configured:false,reachable:false,label:'Chưa cấu hình model local',detail:'Workspace, tìm kiếm và chat hướng dẫn vẫn dùng bình thường. Không có model nào bị tải tự động.'};
  try{
    const ctrl=new AbortController(); const t=setTimeout(()=>ctrl.abort(),2500);
    const res=await fetch(aiEndpoint.replace(/\/$/,'')+'/api/tags',{signal:ctrl.signal}); clearTimeout(t);
    if(res.ok) return {configured:true,reachable:true,label:`Runtime local sẵn sàng${aiModel?` · ${aiModel}`:''}`,detail:'Chỉ gửi câu hỏi và đoạn trích được trích dẫn tới endpoint bạn cấu hình.'};
    throw new Error('HTTP '+res.status);
  }catch(e){ return {configured:true,reachable:false,label:'Không kết nối được runtime local',detail:`${e.message}. Chat sẽ dùng tìm kiếm workspace và ghi rõ điều đó.`}; }
}
async function askRuntime(question,hits){
  const {aiEndpoint,aiModel}=state.settings;
  if(!aiEndpoint||!aiModel) return null;
  const context=hits.map(h=>`[${h.rel}]\n${h.snippet}`).join('\n\n');
  const ctrl=new AbortController(); const t=setTimeout(()=>ctrl.abort(),60000);
  try{
    const res=await fetch(aiEndpoint.replace(/\/$/,'')+'/api/chat',{method:'POST',headers:{'content-type':'application/json'},signal:ctrl.signal,
      body:JSON.stringify({model:aiModel,stream:false,messages:[{role:'system',content:'Trả lời bằng tiếng Việt, chỉ dựa trên ngữ cảnh được cung cấp, trích dẫn tên file. Nếu ngữ cảnh không đủ, nói rõ.'},{role:'user',content:`Ngữ cảnh:\n${context||'(không có đoạn trích)'}\n\nCâu hỏi: ${question}`}]})});
    if(!res.ok) throw new Error('HTTP '+res.status);
    const j=await res.json(); return j.message?.content||j.response||null;
  }finally{clearTimeout(t);}
}
function groundedAnswer(question,hits){
  if(!state.workspacePath) return 'Bạn chưa mở workspace. Hãy bấm **Mở workspace** ở cột trái để chọn thư mục tài liệu; tôi sẽ nhận diện file và tìm kiếm ngay trên máy, không tải lên đâu cả.';
  if(!files.length) return 'Workspace này chưa có file nào được nhận diện. Hãy bấm **Nhập file** để đưa tài liệu vào, rồi hỏi lại.';
  if(!hits.length) return `Tôi đã tìm trong ${files.length} file của workspace nhưng chưa thấy đoạn nào khớp “${question}”. Thử từ khóa ngắn hơn, gõ không dấu, hoặc chọn một file ở cột trái rồi bấm “Hỏi về file này”. Lưu ý: chưa có model AI nên đây là tìm kiếm workspace, không phải suy luận của LLM.`;
  const lines=[`Tôi tìm thấy ${hits.length} đoạn liên quan trong workspace của bạn:`,''];
  for(const h of hits.slice(0,5)) lines.push(`**${h.rel}** — ${h.snippet||h.excerpt||'Không trích xuất được chữ.'}`);
  lines.push('','Bấm vào tên file ở cột trái để xem bản xem trước đầy đủ. Đây là kết quả tìm kiếm trên máy, chưa qua model AI.');
  return lines.join('\n');
}

function registerIpc(){
  ipcMain.handle('state:get',()=>snapshot());
  ipcMain.handle('workspace:choose',async()=>{
    const r=await dialog.showOpenDialog(win,{title:'Mở workspace',properties:['openDirectory','createDirectory']});
    if(r.canceled||!r.filePaths[0]) return snapshot();
    state.workspacePath=r.filePaths[0]; saveState();
    addJob('index','Quét và lập chỉ mục workspace',scanCurrent); return snapshot();
  });
  ipcMain.handle('workspace:create',async(_e,name)=>{
    const clean=String(name||'').trim().replace(/[<>:"/\\|?*]/g,'-');
    if(!clean) throw new Error('Hãy nhập tên workspace');
    const r=await dialog.showOpenDialog(win,{title:'Chọn thư mục chứa workspace mới',properties:['openDirectory','createDirectory']});
    if(r.canceled||!r.filePaths[0]) return snapshot();
    const target=path.join(r.filePaths[0],clean);
    if(fs.existsSync(target)) throw new Error('Thư mục workspace đã tồn tại');
    fs.mkdirSync(target,{recursive:true});
    fs.writeFileSync(path.join(target,'chao-mung.md'),'# Chào mừng đến CryptoEvera Personal AI\n\nWorkspace này nằm trên máy của bạn. Thêm tài liệu rồi hỏi trong khung chat.\n');
    state.workspacePath=target; saveState();
    addJob('index','Quét workspace mới',scanCurrent); return snapshot();
  });
  ipcMain.handle('workspace:importFiles',async()=>{
    if(!state.workspacePath) throw new Error('Hãy mở workspace trước');
    const r=await dialog.showOpenDialog(win,{title:'Nhập file vào workspace',properties:['openFile','multiSelections']});
    if(r.canceled) return snapshot();
    addJob('import',`Nhập ${r.filePaths.length} file`,async(job)=>{
      let done=0;
      for(const src of r.filePaths){ if(job.cancelled) throw new Error('Đã hủy');
        let dest=path.join(state.workspacePath,path.basename(src)); const ext=path.extname(dest),base=dest.slice(0,dest.length-ext.length); let n=1;
        while(fs.existsSync(dest)) dest=`${base} (${n++})${ext}`;
        fs.copyFileSync(src,dest); done++; job.progress=Math.round(done/r.filePaths.length*90); emit();
      }
      await scanCurrent(job); return `Đã nhập ${done} file, không ghi đè file cũ`;
    });
    return snapshot();
  });
  ipcMain.handle('file:preview',(_e,id)=>{ const f=files.find(x=>x.id===id); if(!f) throw new Error('Không tìm thấy file');
    return {...f,text:(f.text||'').slice(0,60000)}; });
  ipcMain.handle('file:reveal',(_e,id)=>{ const f=files.find(x=>x.id===id); if(f) shell.showItemInFolder(f.path); return true; });
  ipcMain.handle('search:query',(_e,q)=>core.searchFiles(files,String(q||'')).map(({text,...f})=>f));
  ipcMain.handle('conversation:new',()=>{ const c={id:crypto.randomUUID(),title:'Cuộc trò chuyện mới',messages:[],createdAt:new Date().toISOString()};
    state.conversations.unshift(c); state.activeConversationId=c.id; saveState(); emit(); return snapshot(); });
  ipcMain.handle('conversation:select',(_e,id)=>{ state.activeConversationId=id; saveState(); emit(); return snapshot(); });
  ipcMain.handle('conversation:delete',(_e,id)=>{ state.conversations=state.conversations.filter(c=>c.id!==id);
    if(state.activeConversationId===id) state.activeConversationId=state.conversations[0]?.id||''; saveState(); emit(); return snapshot(); });
  ipcMain.handle('chat:send',async(_e,question)=>{
    const q=String(question||'').trim(); if(!q) throw new Error('Hãy nhập câu hỏi');
    const c=ensureConversation();
    c.messages.push({role:'user',content:q,at:new Date().toISOString()});
    if(c.messages.length===1) c.title=q.slice(0,48);
    const hits=core.searchFiles(files,q,6);
    let answer=null,source='workspace-search';
    try{ answer=await askRuntime(q,hits); if(answer) source='local-runtime'; }catch(e){ answer=null; }
    if(!answer) answer=groundedAnswer(q,hits);
    c.messages.push({role:'assistant',content:answer,at:new Date().toISOString(),source,citations:hits.map(h=>h.rel)});
    saveState(); emit(); return snapshot();
  });
  ipcMain.handle('hardware:get',hardware);
  ipcMain.handle('intelligence:get',async()=>{
    const hw=await hardware();
    const rec=intel.recommend(state.settings.workProfile||'document',hw);
    return {hardware:hw,profiles:intel.WORK_PROFILES,recommendation:rec,templates:intel.PROJECT_TEMPLATES,
      readiness:intel.assessReadiness(files),stateLabels:intel.STATE_LABEL,
      selectedModelId:state.settings.selectedModelId||'',modelConfig:state.modelConfig||{}};
  });
  ipcMain.handle('intelligence:selectModel',(_e,modelId)=>{
    const model=intel.MODEL_CATALOG.find(x=>x.id===modelId);
    if(!model) throw new Error('Mô hình không có trong catalog');
    // Switching preserves canonical workspace/conversations; only model-specific config changes.
    state.settings.selectedModelId=modelId;
    state.modelConfig={...(state.modelConfig||{}),[modelId]:{contextTokens:8192,selectedAt:new Date().toISOString()}};
    saveState(); emit(); return snapshot();
  });
  ipcMain.handle('project:applyTemplate',(_e,templateId)=>{
    if(!state.workspacePath) throw new Error('Hãy mở workspace trước');
    const tpl=intel.PROJECT_TEMPLATES[templateId]; if(!tpl) throw new Error('Mẫu dự án không tồn tại');
    const created=[];
    for(const name of tpl.files){
      const dest=path.join(state.workspacePath,name);
      if(fs.existsSync(dest)) continue; // never overwrite canonical documents
      const title=name.replace(/\.md$/,'').replace(/^\d+-/,'').replace(/-/g,' ');
      fs.writeFileSync(dest,`# ${title}\n\n> Mẫu “${tpl.name}” do CryptoEvera Personal AI tạo. Hãy điền nội dung thật của dự án; AI không tự bịa thay bạn.\n\n## Nội dung\n\n- \n`);
      created.push(name);
    }
    addJob('template',`Áp mẫu dự án ${tpl.name}`,async(job)=>{await scanCurrent(job);return created.length?`Đã tạo ${created.length} file còn thiếu, không ghi đè file cũ`:'Mọi file mẫu đã tồn tại, không ghi đè';});
    return {created,snapshot:snapshot()};
  });
  ipcMain.handle('ai:status',aiStatus);
  ipcMain.handle('settings:update',(_e,patch)=>{ state.settings={...state.settings,...patch}; saveState(); emit(); return snapshot(); });
  ipcMain.handle('jobs:cancel',(_e,id)=>{ const j=jobs.find(x=>x.id===id); if(j&&(j.status==='running'||j.status==='queued')){j.cancelled=true;j.status='cancelled';j.detail='Người dùng đã hủy';emit();} return snapshot(); });
  ipcMain.handle('jobs:retry',(_e,id)=>{ const j=jobs.find(x=>x.id===id); if(j&&j.status==='failed') addJob(j.type,j.label+' (thử lại)',scanCurrent); return snapshot(); });
  ipcMain.handle('context:preview',(_e,ids,question)=>{
    const selected=files.filter(f=>ids.includes(f.id));
    if(!selected.length) throw new Error('Hãy tick chọn ít nhất một file');
    return core.buildContextPackage({workspaceName:path.basename(state.workspacePath||'workspace'),files:selected,question});
  });
  ipcMain.handle('context:export',async(_e,ids,question)=>{
    const selected=files.filter(f=>ids.includes(f.id));
    if(!selected.length) throw new Error('Hãy tick chọn ít nhất một file');
    const pkg=core.buildContextPackage({workspaceName:path.basename(state.workspacePath||'workspace'),files:selected,question});
    const r=await dialog.showSaveDialog(win,{title:'Xuất Context Package',defaultPath:'cryptoevera-context-package.md',filters:[{name:'Markdown',extensions:['md']}]});
    if(r.canceled||!r.filePath) return {cancelled:true};
    fs.writeFileSync(r.filePath,pkg.markdown);
    addJob('export','Xuất Context Package',async()=>`Đã ghi ${r.filePath} · ${pkg.redactions} mục đã che`);
    return {cancelled:false,path:r.filePath,redactions:pkg.redactions};
  });
}

async function createWindow(){
  loadState();
  if(process.env.CEPA_WORKSPACE) state.workspacePath=process.env.CEPA_WORKSPACE;
  if(!state.workspacePath){
    const sample=path.join(__dirname,'..','sample-workspace');
    if(fs.existsSync(sample)) state.workspacePath=sample;
  }
  ensureConversation();
  win=new BrowserWindow({width:1440,height:900,minWidth:1080,minHeight:680,title:'CryptoEvera Personal AI',
    backgroundColor:state.settings.theme==='light'?'#f7f8fa':'#0d1420',
    webPreferences:{preload:path.join(__dirname,'preload.js'),contextIsolation:true,nodeIntegration:false,sandbox:true}});
  registerIpc();
  await win.loadFile(path.join(__dirname,'index.html'));
  addJob('index','Quét và lập chỉ mục workspace',scanCurrent);
  if(process.env.CEPA_SCREENSHOT){
    await new Promise(r=>setTimeout(r,1800));
    const img=await win.webContents.capturePage();
    fs.writeFileSync(process.env.CEPA_SCREENSHOT,img.toPNG());
    app.quit();
  }
}
app.whenReady().then(createWindow);
app.on('window-all-closed',()=>{ if(process.platform!=='darwin') app.quit(); });
app.on('activate',()=>{ if(BrowserWindow.getAllWindows().length===0) createWindow(); });
