'use strict';
const $=s=>document.querySelector(s);
let state=null, selectedFileId='', checked=new Set(), previewFile=null;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmtBytes=n=>{const u=['B','KB','MB','GB'];let i=0;while(n>=1024&&i<3){n/=1024;i++;}return n.toFixed(i?1:0)+' '+u[i];};
function toast(msg){const t=$('#toast');t.textContent=msg;t.style.display='block';setTimeout(()=>t.style.display='none',3600);}
async function guard(fn){try{return await fn();}catch(e){toast(e.message||String(e));}}
function activeConv(){return state?.conversations.find(c=>c.id===state.activeConversationId);}
function render(){
  if(!state)return;
  document.documentElement.dataset.theme=state.settings.theme||'dark';
  $('#wsName').textContent=state.workspacePath?`${state.workspaceName} · ${state.files.length} file`:'Chưa mở workspace';
  $('#conversations').innerHTML=state.conversations.map(c=>`<div class="row"><button class="conv grow ${c.id===state.activeConversationId?'active':''}" data-conv="${c.id}">${esc(c.title)}<small>${c.messages.length} tin nhắn</small></button><button data-delconv="${c.id}" aria-label="Xóa hội thoại">×</button></div>`).join('')||'<div class="muted">Chưa có hội thoại</div>';
  $('#files').innerHTML=state.files.map(f=>`<div class="row"><input type="checkbox" data-check="${f.id}" ${checked.has(f.id)?'checked':''} aria-label="Chọn ${esc(f.name)} cho Context Package"><button class="file grow ${f.id===selectedFileId?'active':''}" data-file="${f.id}">${esc(f.name)}<small>${esc(f.kind)} · ${fmtBytes(f.size)} · độ tin cậy ${Math.round(f.confidence*100)}%${f.conflict?' · đuôi file không khớp nội dung':''}</small></button></div>`).join('')||'<div class="empty">Chưa có file. Bấm “Nhập file” để thêm tài liệu.</div>';
  const c=activeConv(); $('#chatTitle').textContent=c?c.title:'Hội thoại';
  const msgs=c?.messages||[];
  $('#messages').innerHTML=msgs.length?msgs.map(m=>`<div class="msg ${m.role}"><div class="meta">${m.role==='user'?'Bạn':(m.source==='local-runtime'?'AI local của bạn':'Tìm kiếm workspace (chưa có model AI)')}</div>${esc(m.content).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')}${m.citations?.length?`<div class="meta" style="margin-top:8px">Nguồn: ${m.citations.map(esc).join(' · ')}</div>`:''}</div>`).join('')
    :`<div class="msg"><div class="meta">CryptoEvera Personal AI</div>Xin chào bạn hiền. Tôi đang ở trong workspace <b>${esc(state.workspaceName||'chưa mở')}</b> với ${state.files.length} file. Hãy hỏi về tài liệu của bạn, hoặc chọn một file ở cột trái để xem trước. Chưa cần model AI — tôi tìm kiếm ngay trên máy và trích dẫn nguồn rõ ràng.</div>`;
  $('#messages').scrollTop=$('#messages').scrollHeight;
  $('#ctxCount').textContent=checked.size?`Đã chọn ${checked.size} file cho Context Package`:'Chưa chọn file nào';
  renderJobs();
  $('#profile').value=state.settings.profile||'balanced';
  if(document.activeElement!==$('#aiEndpoint'))$('#aiEndpoint').value=state.settings.aiEndpoint||'';
  if(document.activeElement!==$('#aiModel'))$('#aiModel').value=state.settings.aiModel||'';
}
function renderJobs(){
  const el=$('#panel-jobs'); if(!state)return;
  const label={queued:'Đang chờ',running:'Đang chạy',completed:'Hoàn tất',failed:'Thất bại',cancelled:'Đã hủy'};
  el.innerHTML='<h2>Công việc nền</h2>'+(state.jobs.length?state.jobs.map(j=>`<div class="card"><b>${esc(j.label)}</b><span class="${j.status==='completed'?'ok':j.status==='failed'?'bad':'warn'}">${label[j.status]||j.status}</span> <span class="muted">${esc(j.detail||'')}</span><div class="progress" style="margin:8px 0"><i style="width:${j.progress||0}%"></i></div>${j.status==='running'||j.status==='queued'?`<button data-canceljob="${j.id}">Hủy</button>`:''}${j.status==='failed'?`<button data-retryjob="${j.id}">Thử lại</button>`:''}</div>`).join(''):'<div class="empty">Chưa có công việc nào.</div>');
}
async function refreshAi(){
  const s=await guard(()=>window.cepa.aiStatus()); if(!s)return;
  $('#aiBadge').textContent=s.label; $('#aiBadge').className=s.reachable?'ok':'muted';
  $('#aiStatus').innerHTML=`<div class="card"><b>${esc(s.label)}</b><span class="muted">${esc(s.detail)}</span></div>`;
}
async function showHardware(){
  const el=$('#panel-hardware'); el.innerHTML='<div class="empty">Đang kiểm tra máy của bạn…</div>';
  const h=await guard(()=>window.cepa.hardware()); if(!h)return;
  const card=(t,v,d)=>`<div class="card"><span class="muted">${t}</span><b>${esc(v)}</b><span class="muted">${esc(d||'')}</span></div>`;
  el.innerHTML='<h2>Máy tính của bạn</h2>'
    +card('Hệ điều hành',`${h.os} · ${h.arch}`)
    +card('Bộ xử lý',h.cpu,`${h.cores} luồng xử lý`)
    +card('Bộ nhớ RAM',`${h.ramTotalGB.toFixed(1)} GB tổng · còn trống ${h.ramFreeGB.toFixed(1)} GB`,'RAM trống thay đổi theo ứng dụng đang mở')
    +card('Ổ đĩa',`Còn trống ${h.diskFreeGB.toFixed(1)} GB`,'Model AI và chỉ mục cần dung lượng trống')
    +card('Card đồ họa',h.gpu,h.gpuEvidence)
    +`<div class="card"><span class="muted">Khuyến nghị model local</span><b>${esc(h.advice.level)}</b><span class="muted">${esc(h.advice.detail)}</span></div>`
    +'<button id="hwRefresh" class="primary">Kiểm tra lại</button>';
  $('#hwRefresh').onclick=showHardware;
}
async function showPreview(id){
  selectedFileId=id; render();
  const f=await guard(()=>window.cepa.preview(id)); if(!f)return; previewFile=f;
  $('#panel-preview').innerHTML=`<h2>${esc(f.name)}</h2>
    <div class="card"><b>${esc(f.kind.toUpperCase())} · ${fmtBytes(f.size)}</b><span class="muted">Nhận diện: ${esc(f.evidence.join(', '))} · độ tin cậy ${Math.round(f.confidence*100)}%${f.conflict?' · cảnh báo: đuôi file không khớp nội dung thật':''}</span>
    <div style="margin-top:8px">Thao tác khả dụng: ${f.operations.map(esc).join(' · ')}</div></div>
    <div class="row"><button id="askFile" class="primary grow">Hỏi về file này</button><button id="revealFile">Mở vị trí file</button></div>
    ${f.text?`<pre>${esc(f.text)}</pre>`:'<div class="empty">Không trích xuất được chữ từ file này. File gốc không bị thay đổi. PDF dạng ảnh quét cần OCR — tính năng chưa có trong bản thử nghiệm này.</div>'}`;
  $('#askFile').onclick=()=>{$('#input').value=`Tóm tắt nội dung chính của file ${f.name}`;$('#input').focus();};
  $('#revealFile').onclick=()=>window.cepa.reveal(f.id);
  switchTab('preview');
}
function switchTab(name){
  document.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.tab===name)));
  for(const t of ['preview','hardware','jobs','context','settings']) $('#panel-'+t).hidden=t!==name;
  if(name==='hardware') showHardware();
  if(name==='jobs') renderJobs();
}
async function send(text){
  const q=(text??$('#input').value).trim(); if(!q)return;
  $('#input').value=''; $('#send').disabled=true; $('#send').textContent='Đang trả lời…';
  const s=await guard(()=>window.cepa.send(q)); if(s){state=s;render();}
  $('#send').disabled=false; $('#send').textContent='Gửi'; $('#input').focus();
}
document.addEventListener('click',async e=>{
  const conv=e.target.closest('[data-conv]'); if(conv){state=await window.cepa.selectConversation(conv.dataset.conv);render();return;}
  const del=e.target.closest('[data-delconv]'); if(del){if(confirm('Xóa hội thoại này? File workspace không bị ảnh hưởng.')){state=await window.cepa.deleteConversation(del.dataset.delconv);render();}return;}
  const file=e.target.closest('[data-file]'); if(file){showPreview(file.dataset.file);return;}
  const chip=e.target.closest('[data-chip]'); if(chip){send(chip.dataset.chip);return;}
  const tab=e.target.closest('[data-tab]'); if(tab){switchTab(tab.dataset.tab);return;}
  const cancel=e.target.closest('[data-canceljob]'); if(cancel){state=await window.cepa.cancelJob(Number(cancel.dataset.canceljob));render();return;}
  const retry=e.target.closest('[data-retryjob]'); if(retry){state=await window.cepa.retryJob(Number(retry.dataset.retryjob));render();return;}
});
document.addEventListener('change',e=>{
  const chk=e.target.closest('[data-check]'); if(chk){chk.checked?checked.add(chk.dataset.check):checked.delete(chk.dataset.check);render();}
});
$('#openWs').onclick=async()=>{const s=await guard(()=>window.cepa.chooseWorkspace());if(s){state=s;checked.clear();render();}};
$('#createWs').onclick=async()=>{const s=await guard(()=>window.cepa.createWorkspace($('#newWsName').value));if(s){state=s;checked.clear();render();toast('Đã tạo workspace');}};
$('#importBtn').onclick=async()=>{const s=await guard(()=>window.cepa.importFiles());if(s){state=s;render();switchTab('jobs');}};
$('#newConv').onclick=async()=>{state=await window.cepa.newConversation();render();$('#input').focus();};
$('#send').onclick=()=>send();
$('#input').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send();}});
$('#themeBtn').onclick=async()=>{const next=state.settings.theme==='light'?'dark':'light';state=await window.cepa.updateSettings({theme:next});render();};
async function doSearch(){
  const q=$('#searchBox').value.trim(); if(!q){$('#searchResults').innerHTML='';return;}
  const hits=await guard(()=>window.cepa.search(q)); if(!hits)return;
  $('#searchResults').innerHTML='<h2>Kết quả tìm kiếm</h2>'+(hits.length?hits.map(h=>`<button class="file" data-file="${h.id}">${esc(h.rel)}<small>${esc(h.snippet||'')}</small></button>`).join(''):'<div class="muted" style="margin-bottom:8px">Không thấy đoạn nào khớp. Thử từ khóa ngắn hơn.</div>');
}
$('#searchBtn').onclick=doSearch;
$('#searchBox').addEventListener('keydown',e=>{if(e.key==='Enter')doSearch();});
$('#ctxPreview').onclick=async()=>{
  const pkg=await guard(()=>window.cepa.contextPreview([...checked],'')); if(!pkg)return;
  $('#ctxOut').innerHTML=`<div class="card"><b>Đã che ${pkg.redactions} mục nhạy cảm</b><span class="muted">Đọc lại trước khi chia sẻ — việc che tự động không bảo đảm tuyệt đối.</span></div><pre>${esc(pkg.markdown)}</pre>`;
};
$('#ctxExport').onclick=async()=>{
  const r=await guard(()=>window.cepa.contextExport([...checked],'')); if(!r||r.cancelled)return;
  toast(`Đã xuất Context Package: ${r.path}`); switchTab('jobs');
};
$('#saveSettings').onclick=async()=>{
  state=await window.cepa.updateSettings({profile:$('#profile').value,aiEndpoint:$('#aiEndpoint').value.trim(),aiModel:$('#aiModel').value.trim()});
  render(); await refreshAi(); toast('Đã lưu cài đặt');
};
window.cepa.onState(s=>{state=s;render();});
(async()=>{state=await window.cepa.getState();render();refreshAi();})();
