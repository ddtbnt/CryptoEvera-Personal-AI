'use strict';
const test=require('node:test'); const assert=require('node:assert');
const intel=require('../src/intelligence');
const tho={ramTotalGB:23.69,ramFreeGB:2.38,diskFreeGB:6.22};
test('low free RAM/disk never yields verified or downloadable recommendation',()=>{
  const r=intel.recommend('document',tho);
  for(const e of r.evaluated){assert.notEqual(e.state,'verified');assert.equal(e.downloadAllowed,false);}
  assert.ok(r.evaluated.find(e=>e.model.id.includes('7b')).state.startsWith('incompatible'));
  assert.equal(r.evaluated.find(e=>e.model.id.includes('gemma')).state,'blocked-license');
});
test('ample hardware yields estimated (not verified) recommendation with reasons',()=>{
  const r=intel.recommend('software',{ramTotalGB:32,ramFreeGB:20,diskFreeGB:200});
  assert.ok(r.recommended); assert.equal(r.recommended.state,'estimated-compatible'); assert.ok(r.recommended.reasons.length);
});
test('catalog honesty: checksum only where published, none approved',()=>{
  for(const m of intel.MODEL_CATALOG)assert.notEqual(m.status,'approved');
  assert.match(intel.MODEL_CATALOG.find(m=>m.id.startsWith('phi')).checksumSha256,/^[0-9a-f]{64}$/);
});
test('readiness assessment guides next actions',()=>{
  const empty=intel.assessReadiness([]); assert.equal(empty.state,'initial-setup'); assert.ok(empty.nextActions.length>=5);
  const full=intel.assessReadiness(['README.md','01-muc-tieu.md','02-yeu-cau.md','03-quyet-dinh.md','04-dau-viec.md','05-nguon-tham-khao.md','06-ngu-canh-ai.md'].map(rel=>({rel})));
  assert.equal(full.state,'ready-ai-assisted');
});
