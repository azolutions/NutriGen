"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const rules = require("../rules");
const kb = require("../knowledge");
const inputs = [...rules, ...rules.combos];
const entries = kb.build(inputs);

test("0.9 covers all rules, three hypotheses and one dietary guideline",()=>{
  assert.equal(entries.length,161);
  assert.equal(new Set(entries.map(e=>e.id)).size,entries.length);
  for(const entry of entries){
    assert.ok(kb.stages[entry.stage]);
    assert.ok(entry.sources.length && entry.sources.every(([,url])=>url.startsWith("https://")));
  }
  for(const rule of inputs)assert.ok(entries.some(e=>e.id===rule.rsid));
});
test("prior catalog is independent of changes to the current rules",()=>{
  const edited=kb.build([{...inputs[0],topic:"Test"},...inputs.slice(1)]);
  assert.equal(edited[0].previous.title,inputs[0].topic);
  assert.ok(edited[0].changed);
  assert.equal(globalThis.Nutrigen08.length,118);
  assert.equal(entries.filter(x=>x.changed).length,71);
});
test("stages have explicit evidence and do not assign dietary recommendations to SNPs",()=>{
  assert.deepEqual(entries.filter(x=>x.stage==="Handlungsempfehlung").map(x=>x.id),["DGE-B12"]);
  const replication=entries.filter(x=>x.stage==="Replikation");
  assert.equal(replication.length,3);
  assert.ok(replication.every(x=>x.sources.some(([,url])=>url.includes("20541252"))));
  assert.equal(entries.filter(x=>x.stage==="Offen").length,87);
});
test("research hypotheses are separate from personal evaluation",()=>{
  const hypotheses=entries.filter(x=>x.stage==="Hypothese");
  assert.equal(hypotheses.length,3);
  assert.ok(hypotheses.every(h=>!inputs.some(x=>x.rsid===h.id)));
});
test("catalog does not serialize personal or rule outcome data",()=>{
  const encoded=JSON.stringify(entries);
  assert.doesNotMatch(encoded,/"(outcomes|genotype|profile|sourceFile|findings|rawGenotype)"\s*:/);
});
