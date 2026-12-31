'use strict';
// CEPA-DESKTOP-INTELLIGENCE-001 controlled increment.
// Honesty rules: unknown != compatible; no model here is Approved; a checksum
// is recorded only where a source page published it (verified 2026-12-31).
const WORK_PROFILES=[
 {id:'everyday',name:'Trợ lý hằng ngày',desc:'Hỏi đáp, viết ngắn, sắp xếp việc cá nhân',needs:{vietnamese:3,reasoning:2,document:1,coding:0,context:4096,structured:1}},
 {id:'document',name:'Tài liệu & tri thức',desc:'Đọc, tóm tắt, hỏi đáp trên tài liệu của bạn',needs:{vietnamese:3,reasoning:2,document:3,coding:0,context:8192,structured:2}},
 {id:'research',name:'Nghiên cứu & phân tích',desc:'Tổng hợp nguồn, so sánh, lập luận dài',needs:{vietnamese:3,reasoning:3,document:3,coding:1,context:8192,structured:2}},
 {id:'software',name:'Phát triển phần mềm',desc:'Đọc code, giải thích, đề xuất sửa lỗi',needs:{vietnamese:2,reasoning:3,document:2,coding:3,context:8192,structured:3}},
 {id:'data',name:'Phân tích dữ liệu',desc:'Bảng tính, trích xuất có cấu trúc, báo cáo',needs:{vietnamese:2,reasoning:3,document:2,coding:2,context:8192,structured:3}},
 {id:'writing',name:'Viết & giao tiếp',desc:'Soạn thảo tiếng Việt, email, nội dung',needs:{vietnamese:3,reasoning:2,document:2,coding:0,context:4096,structured:1}},
 {id:'project',name:'Quản lý dự án & công việc',desc:'Kế hoạch, đầu việc, quyết định, trạng thái',needs:{vietnamese:3,reasoning:2,document:2,coding:0,context:8192,structured:2}},
];
// capability: 0-3 qualitative, evidence labelled; vietnamese not internally measured yet.
const MODEL_CATALOG=[
 {id:'qwen2.5-3b-instruct-q4km',name:'Qwen2.5 3B Instruct (Q4_K_M)',publisher:'Qwen (Alibaba)',paramsB:3.09,quant:'Q4_K_M',sizeGB:1.9,context:32768,license:'Apache-2.0',gated:false,
  baseRepo:'Qwen/Qwen2.5-3B-Instruct',ggufSource:'Community GGUF quantizations of the official base model',checksumSha256:null,status:'candidate',
  caps:{vietnamese:2,reasoning:2,document:2,coding:2,structured:2},evidence:'Publisher model card; Vietnamese quality not yet measured internally',reviewDate:'2026-12-31',
  limits:'Nhỏ nên lập luận dài và tài liệu phức tạp còn hạn chế; chưa đo tiếng Việt nội bộ.'},
 {id:'phi-4-mini-instruct-q4km',name:'Phi-4-mini Instruct (Q4_K_M)',publisher:'Microsoft',paramsB:3.84,quant:'Q4_K_M',sizeGB:2.49,context:131072,license:'MIT',gated:false,
  baseRepo:'microsoft/Phi-4-mini-instruct',baseRevision:'cfbefacb99257ffa30c83adab238a50856ac3083',ggufSource:'GainPublications/Phi-4-mini-instruct-GGUF (llama.cpp conversion, documented build)',
  checksumSha256:'5d2bfa39f12d0c2b4aed118e84e5721cd547630b4fd7f1783ad30c5ffb124062',status:'candidate',
  caps:{vietnamese:1,reasoning:3,document:2,coding:2,structured:2},evidence:'Publisher model card; conversion repo publishes size+SHA-256; Vietnamese not yet measured internally',reviewDate:'2026-12-31',
  limits:'Mạnh về lập luận so với kích thước; tiếng Việt chưa được đo nội bộ, context dài tốn bộ nhớ.'},
 {id:'qwen2.5-7b-instruct-q4km',name:'Qwen2.5 7B Instruct (Q4_K_M)',publisher:'Qwen (Alibaba)',paramsB:7.61,quant:'Q4_K_M',sizeGB:4.68,context:32768,license:'Apache-2.0',gated:false,
  baseRepo:'Qwen/Qwen2.5-7B-Instruct',ggufSource:'Qwen/Qwen2.5-7B-Instruct-GGUF (official GGUF repo)',checksumSha256:null,status:'candidate',
  caps:{vietnamese:2,reasoning:3,document:3,coding:3,structured:3},evidence:'Official GGUF repo README (7.61B, 28 layers, 32,768 context, Apache-2.0); Vietnamese not yet measured internally',reviewDate:'2026-12-31',
  limits:'Chất lượng tốt hơn nhóm 3B nhưng cần RAM/ổ đĩa lớn hơn rõ rệt.'},
 {id:'gemma-3-4b-it-q4km',name:'Gemma 3 4B IT (Q4_K_M)',publisher:'Google DeepMind',paramsB:4.3,quant:'Q4_K_M',sizeGB:2.5,context:131072,license:'Gemma Terms of Use',gated:true,
  baseRepo:'google/gemma-3-4b-it',ggufSource:'Community GGUF quantizations',checksumSha256:null,status:'blocked-license-review',
  caps:{vietnamese:2,reasoning:2,document:2,coding:1,structured:2},evidence:'License is Gemma Terms (gated acknowledgement), not Apache/MIT; needs owner legal review',reviewDate:'2026-12-31',
  limits:'Chưa đề xuất tải: điều khoản Gemma và gated access cần owner duyệt pháp lý trước.'},
];
function estimateMemoryGB(model,contextTokens=8192){
  const weights=model.sizeGB;
  const kvGB=model.paramsB*0.045*(contextTokens/8192); // planning estimate, not measured
  const overheadGB=0.6;
  const subtotal=weights+kvGB+overheadGB;
  return {weightsGB:+weights.toFixed(2),kvGB:+kvGB.toFixed(2),overheadGB,marginGB:+(subtotal*0.2).toFixed(2),totalGB:+(subtotal*1.2).toFixed(2),contextTokens};
}
function diskNeedGB(model){ return +(model.sizeGB*2+2).toFixed(2); } // download + staging + 2GB reserve
function evaluateModel(model,profile,hardware,contextTokens){
  const ctx=Math.min(contextTokens||profile.needs.context,model.context);
  const mem=estimateMemoryGB(model,ctx), disk=diskNeedGB(model);
  const reasons=[],warnings=[];
  let fit=0; for(const k of ['vietnamese','reasoning','document','coding','structured']){
    const need=profile.needs[k]||0, have=model.caps[k]||0;
    fit+=Math.min(have,need)*2-(have<need?(need-have)*3:0);
    if(need>=3&&have>=3)reasons.push(`Đáp ứng nhu cầu ${k} của hồ sơ công việc`);
    if(need>=2&&have<need)warnings.push(`Yếu hơn nhu cầu ${k} của hồ sơ công việc`);
  }
  if(model.context>=profile.needs.context)reasons.push('Context đủ cho hồ sơ công việc'); else warnings.push('Context ngắn hơn nhu cầu hồ sơ');
  let state;
  if(model.status==='blocked-license-review')state='blocked-license';
  else if(hardware.diskFreeGB<disk)state='incompatible-disk';
  else if(hardware.ramFreeGB>=mem.totalGB)state='estimated-compatible';
  else if(hardware.ramTotalGB>=mem.totalGB+4)state='limited-ram-now';
  else state='incompatible-ram';
  if(state==='estimated-compatible')reasons.push(`RAM trống hiện tại đủ cho ước tính ${mem.totalGB} GB (chưa kiểm chứng bằng inference thật)`);
  if(state==='limited-ram-now')warnings.push(`RAM trống hiện tại ${hardware.ramFreeGB.toFixed(1)} GB < ước tính ${mem.totalGB} GB; đóng bớt ứng dụng rồi kiểm tra lại`);
  if(state==='incompatible-disk')warnings.push(`Ổ đĩa trống ${hardware.diskFreeGB.toFixed(1)} GB < cần an toàn ${disk} GB (tải + staging + dự phòng 2 GB)`);
  if(state==='incompatible-ram')warnings.push(`Tổng RAM không đủ dư địa cho ước tính ${mem.totalGB} GB`);
  if(!model.checksumSha256)warnings.push('Chưa có SHA-256 đã verify cho file GGUF cụ thể — chưa được phép tải tự động');
  const score=fit-(state==='estimated-compatible'?0:state==='limited-ram-now'?6:20)-model.sizeGB*0.4+(model.checksumSha256?2:0);
  return {model,state,score:+score.toFixed(2),memory:mem,diskNeedGB:disk,reasons,warnings,downloadAllowed:false,
    downloadBlockReason:'Catalog chưa có model Approved; tải tự động chỉ bật sau owner duyệt catalog + checksum + runtime probe.'};
}
const STATE_LABEL={'estimated-compatible':'Dự kiến chạy được — chưa kiểm chứng','limited-ram-now':'Có thể chạy sau khi giải phóng RAM','incompatible-disk':'Chưa đủ ổ đĩa an toàn','incompatible-ram':'RAM không đủ dư địa','blocked-license':'Chặn: cần duyệt điều khoản','verified':'Tương thích đã kiểm chứng'};
function recommend(profileId,hardware){
  const profile=WORK_PROFILES.find(p=>p.id===profileId)||WORK_PROFILES[1];
  const evaluated=MODEL_CATALOG.map(m=>evaluateModel(m,profile,hardware)).sort((a,b)=>b.score-a.score);
  const usable=evaluated.filter(e=>e.state==='estimated-compatible'||e.state==='limited-ram-now');
  return {profile,evaluated,recommended:usable[0]||null,
    guidance:usable.length?`Đề xuất mặc định: ${usable[0].model.name} cho “${profile.name}”. Đây là dự kiến theo phần cứng hiện tại, chưa phải kiểm chứng inference.`
      :'Chưa có mô hình nào an toàn trên máy lúc này. Hãy giải phóng RAM/ổ đĩa hoặc dùng workspace không AI — mọi tính năng tài liệu vẫn hoạt động.'};
}
const PROJECT_TEMPLATES={
 general:{name:'Dự án chung',files:['README.md','01-muc-tieu.md','02-yeu-cau.md','03-quyet-dinh.md','04-dau-viec.md','05-nguon-tham-khao.md','06-ngu-canh-ai.md']},
 software:{name:'Phát triển phần mềm',files:['README.md','01-muc-tieu.md','02-yeu-cau.md','03-kien-truc.md','04-quyet-dinh.md','05-dau-viec.md','06-nguon-tham-khao.md','07-ngu-canh-ai.md']},
 business:{name:'Vận hành doanh nghiệp',files:['README.md','01-muc-tieu.md','02-quy-trinh.md','03-quyet-dinh.md','04-dau-viec.md','05-nguon-tham-khao.md','06-ngu-canh-ai.md']},
 research:{name:'Nghiên cứu',files:['README.md','01-cau-hoi-nghien-cuu.md','02-nguon-tham-khao.md','03-phan-tich.md','04-quyet-dinh.md','05-dau-viec.md','06-ngu-canh-ai.md']},
 data:{name:'Phân tích dữ liệu',files:['README.md','01-muc-tieu.md','02-du-lieu-va-nguon.md','03-phan-tich.md','04-quyet-dinh.md','05-dau-viec.md','06-ngu-canh-ai.md']},
 education:{name:'Học tập',files:['README.md','01-muc-tieu-hoc.md','02-lo-trinh.md','03-ghi-chep.md','04-dau-viec.md','05-nguon-tham-khao.md','06-ngu-canh-ai.md']},
 documents:{name:'Quản lý tài liệu',files:['README.md','01-muc-tieu.md','02-danh-muc-tai-lieu.md','03-quyet-dinh.md','04-dau-viec.md','05-nguon-tham-khao.md','06-ngu-canh-ai.md']},
 knowledge:{name:'Tri thức cá nhân',files:['README.md','01-muc-tieu.md','02-ghi-chep.md','03-quyet-dinh.md','04-dau-viec.md','05-nguon-tham-khao.md','06-ngu-canh-ai.md']},
};
function assessReadiness(files){
  const names=files.map(f=>f.rel.toLowerCase());
  const has=re=>names.some(n=>re.test(n));
  const checks=[
   {id:'identity',label:'Định danh dự án (README)',ok:has(/readme/),action:'Tạo README.md mô tả dự án là gì, cho ai.'},
   {id:'objectives',label:'Mục tiêu & phạm vi',ok:has(/muc-tieu|objective|goal/),action:'Thêm tài liệu mục tiêu: kết quả mong muốn và ngoài phạm vi.'},
   {id:'requirements',label:'Yêu cầu / quy trình',ok:has(/yeu-cau|requirement|quy-trinh|lo-trinh/),action:'Ghi yêu cầu hoặc quy trình chính để AI không tự đoán.'},
   {id:'decisions',label:'Quyết định đã chốt',ok:has(/quyet-dinh|decision|adr/),action:'Ghi các quyết định đã chốt và lý do.'},
   {id:'tasks',label:'Đầu việc & trạng thái',ok:has(/dau-viec|task|todo/),action:'Thêm danh sách đầu việc có trạng thái.'},
   {id:'sources',label:'Nguồn tham khảo truy vết được',ok:has(/nguon|source|tham-khao/),action:'Thêm nguồn tham khảo kèm liên kết/ngày kiểm chứng.'},
   {id:'context',label:'Ngữ cảnh AI',ok:has(/ngu-canh|context/),action:'Tạo ghi chú ngữ cảnh AI: ràng buộc, thuật ngữ, điều cấm.'},
   {id:'documents',label:'Có tài liệu làm việc',ok:files.length>=3,action:'Nhập thêm tài liệu thật của dự án vào workspace.'},
  ];
  const done=checks.filter(c=>c.ok).length;
  const state=done<=2?'initial-setup':done<=5?'needs-attention':done<checks.length?'ready-basic':'ready-ai-assisted';
  const label={'initial-setup':'Mới thiết lập','needs-attention':'Cần bổ sung','ready-basic':'Sẵn sàng làm việc cơ bản','ready-ai-assisted':'Sẵn sàng làm việc với AI'}[state];
  return {checks,done,total:checks.length,state,label,nextActions:checks.filter(c=>!c.ok).map(c=>c.action)};
}
module.exports={WORK_PROFILES,MODEL_CATALOG,PROJECT_TEMPLATES,STATE_LABEL,estimateMemoryGB,diskNeedGB,evaluateModel,recommend,assessReadiness};
