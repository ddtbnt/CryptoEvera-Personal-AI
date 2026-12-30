'use strict';
const test=require('node:test'); const assert=require('node:assert'); const fs=require('fs'); const os=require('os'); const path=require('path');
const core=require('../src/core');
test('Vietnamese diacritic-insensitive search cites source',()=>{
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'cepa-'));
  fs.writeFileSync(path.join(dir,'tai-chinh.md'),'# Tài chính\nQuản trị rủi ro là quan trọng.');
  const files=core.scanWorkspace(dir);
  const hits=core.searchFiles(files,'quan tri rui ro');
  assert.equal(hits.length,1); assert.equal(hits[0].rel,'tai-chinh.md'); assert.match(hits[0].snippet,/Quản trị/);
});
test('recognition flags extension conflict and unknown honestly',()=>{
  assert.equal(core.recognize('a.pdf',Buffer.from('not pdf')).conflict,true);
  assert.equal(core.recognize('a.xyz',Buffer.alloc(0)).supported,false);
  assert.equal(core.recognize('a.pdf',Buffer.from('%PDF-1.7')).kind,'pdf');
});
test('redaction and context package',()=>{
  const pkg=core.buildContextPackage({workspaceName:'w',files:[{rel:'a.md',kind:'md',size:10,text:'api_key=sk-1234567890abcdefghij lien he a@b.com'}]});
  assert.ok(pkg.redactions>=2); assert.doesNotMatch(pkg.markdown,/sk-1234|a@b\.com/);
});
test('model advice never passes on low resources',()=>{
  assert.match(core.modelAdvice({ramTotalGB:24,ramFreeGB:2.4,diskFreeGB:6}).level,/Chưa nên/);
});
test('PDF text extraction',()=>{
  const pdf=Buffer.from('%PDF-1.4\n1 0 obj<</Length 44>>stream\nBT (Xin chao Viet Nam) Tj ET\nendstream endobj');
  assert.match(core.extractText('a.pdf',pdf),/Xin chao Viet Nam/);
});
