"use strict";
const test=require("node:test"),assert=require("node:assert/strict");
const de=require("../rules"),{data:en,page}=require("../build-en");
const app=require("../app");
test("DE and EN agree on all genotypes, statuses and locations",()=>{
 const all=[...de,...de.combos],other=[...en.NUTRIGEN_RULES,...en.NUTRIGEN_COMBOS];
 assert.equal(other.length,157);
 all.forEach((r,i)=>{
   const e=other[i];
   assert.equal(r.rsid,e.rsid);
   assert.deepEqual(e.hg19,r.hg19);
   assert.deepEqual(e.alleles,r.alleles);
   assert.ok(e.topic&&e.category&&e.scope&&e.action);
   assert.deepEqual(Object.keys(r.outcomes),Object.keys(e.outcomes));
   for(const [gt,o] of Object.entries(r.outcomes)){
     assert.equal(e.outcomes[gt][2],o[2]);
     assert.ok(e.outcomes[gt][0]&&e.outcomes[gt][1]);
   }
 });
});
test("metabolic markers reflect the higher group mean",()=>{
 const variants=de.filter(r=>r.trait);
 assert.deepEqual(["HDL","LDL","GLU"].map(t=>variants.filter(r=>r.trait===t).length),[21,15,6]);
 for(const [id,a] of Object.entries({rs1367117:"A",rs629301:"T",rs2479409:"G",rs4299376:"G",rs1047891:"C",rs560887:"C",rs2191349:"T"})){
  const r=variants.find(r=>r.rsid===id);assert.equal(r.alleles[0],a);
  assert.ok(r.outcomes[a+a][0].endsWith("2 × "+a));
 }
});
test("English nutrition and knowledge exports contain no German UI copy",()=>{
 assert.equal(en.englishEntries.length,161);
 assert.doesNotMatch(JSON.stringify([en.NUTRIGEN_DIET,en.englishEntries]),/[äöüßÄÖÜ]/);
 assert.match(page,/lang="en"/);
 const data=app.parse23andMe(require("fs").readFileSync(__dirname+"/sample-23andme.txt","utf8"));
 const findings=app.evaluateAll(data,en.NUTRIGEN_RULES,en.NUTRIGEN_COMBOS);
 assert.equal(findings.filter(x=>x.status==="matched").length,157);
 const plan=app.buildDietPlan(findings,en.NUTRIGEN_DIET);
 assert.ok(plan.priorities.length>0);
 assert.doesNotMatch(JSON.stringify(plan),/APOE/);
});
