"use strict";
// Build the English edition from the same genotypes, statuses and references.
const fs=require("node:fs"),path=require("node:path");
const read=f=>fs.readFileSync(path.join(__dirname,f),"utf8");
const en=require("./en-data.json"),rules=require("./rules"),diet=require("./diet"),kb=require("./knowledge");
const original=kb.build([...rules,...rules.combos]);
const copy=x=>JSON.parse(JSON.stringify(x));
const cats=Object.fromEntries(require("./app").CATEGORY_ORDER.map((k,i)=>[k,"Clinical findings|Medication|Cancer associations|Heart and circulation|Brain and memory|Eyes|Lungs and liver|Immune system|Skin and sunlight|Digestion|Micronutrients|Macronutrients|Blood lipids|Blood glucose|Weight|Uric acid|Fitness and sleep|Stimulants and alcohol|Taste".split("|")[i]]));
const nutrients={"Nüchternglukose":"Fasting glucose","HDL-Cholesterin":"HDL cholesterol","LDL-Cholesterin":"LDL cholesterol","Eisen":"Iron","Selen":"Selenium","Zink":"Zinc","Folat":"Folate","Jod":"Iodine"};
function translate(r){
 const x=copy(r);
 x.category=cats[r.category];
 x.gene=x.gene.replace("Markervariante","proxy").replace("MYC-Region","MYC region");
 x.sources=x.sources.map(([,u])=>[(u.includes("?term=")?"Search · ":"")+new URL(u).hostname+" · "+x.gene,u]);
 x.scope="Associations vary between populations. One marker cannot diagnose or exclude a condition.";
 x.action="Consider symptoms, family history and clinical measurements. Confirm important findings before acting.";
 x.evidence=r.evidence.startsWith("hoch")?"Strong evidence for the reported association or variant":r.evidence.startsWith("moderat")?"Moderate evidence":"Limited evidence";
 if(x.sensitive){
   x.sensitiveLabel="APOE and Alzheimer’s susceptibility";
   x.topic="APOE type and Alzheimer’s susceptibility";
   x.scope="Two-marker estimate. It does not predict whether you will develop dementia. Consider genetic counselling.";
   for(const [gt,o] of Object.entries(x.outcomes)){
     o[0]=gt;o[1]=gt.includes("4")?"APOE ε4 is associated with higher average Alzheimer’s risk. Many carriers never develop it.":gt.includes("2")?"APOE ε2 is associated with lower average Alzheimer’s risk. Lipid effects can vary.":"Common reference type. Other risk factors still matter.";
   }
   return x;
 }
 let allele,detail;
 if(r.research){
   x.nutrient=nutrients[r.nutrient]||r.nutrient;
   x.topic=x.nutrient+" · "+x.gene+" (study marker)";
   x.evidence="Genome-wide biomarker association";
   allele=x.alleles[0];
   const measure=({Zinc:"red blood cell zinc",Iron:"serum iron",Magnesium:"serum magnesium","Vitamin D":"25(OH)D","Vitamin C":"plasma vitamin C"})[x.nutrient]||x.nutrient;
   detail=allele+" was associated with higher average "+measure+" levels than "+x.alleles[1]+" in the study.";
   x.scope="A locus label does not establish a causal gene. Linked markers cannot be added up. Higher is not always better.";
   x.action="This cannot predict a personal blood level or supplement requirement.";
 }else{
   const desc=en.rules[x.rsid];
   if(!desc)throw Error(x.rsid);
   allele=desc[0];[x.topic,detail]=desc.slice(2).split("|");
   if(!detail){if(x.topic!=="Melanoma")x.topic+=" cancer";detail="Small population association with higher susceptibility. This is not a hereditary cancer screen.";}
   if(x.category==="Medication")x.action="Do not change medication based on this result. A single SNP cannot establish a full drug-response phenotype. Ask your prescriber about clinical confirmation.";
 }
 for(const [gt,o] of Object.entries(x.outcomes)){
   const n=[...gt].filter(a=>a===allele).length;
   o[0]=n+" "+(n===1?"copy":"copies")+" of "+allele;
   o[1]=x.research?detail:n===0?"No copy of the study allele was found. This does not exclude other genetic or non-genetic influences.":("Reported association for "+allele+" · "+detail);
   if(x.rsid==="rs4988235")o[1]=n===2?"Reduced lactase persistence is more likely. Lactose intolerance depends on symptoms.":"Lactase persistence is more likely, although symptoms can still occur.";
   if(x.rsid==="rs1229984"&&!n)o[1]="Slower average conversion of alcohol to acetaldehyde than in T carriers.";
   if(o[2]==="klinisch")o[1]+=" Clinical confirmation recommended.";
 }
 return x;
}
const english=rules.map(translate),combos=rules.combos.map(translate);
const catalog=new Map([...english,...combos].map(x=>[x.rsid,x]));
const foods=copy(diet);
foods.THEMES=Object.values(en.themes);
foods.BASELINE={intro:"For generally healthy adults, everyday eating patterns matter more than a single genetic variant.",points:[["Drinks","Choose water or unsweetened tea."],["Plants","Include a variety of fruit, vegetables, pulses and nuts."],["Grains","Prefer whole grains."],["Fats","Use vegetable oils such as rapeseed oil."],["Supplements","Plan B12 on a vegan diet. Seek professional advice for other supplementation."]],source:["German Nutrition Society (DGE)",diet.BASELINE.source[1]]};
for(const entry of Object.values(foods.diet)){
 entry.theme=en.themes[entry.theme]||null;
 entry.lab=en.labs[entry.lab]||null;
 for(const t of Object.values(entry.tips)){
   t.title=en.tips[t.title];
   t.more=t.more.map(f=>en.food[f]);t.less=t.less.map(f=>en.food[f]);
   if(!t.title||[...t.more,...t.less].some(f=>!f))throw Error("Missing nutrition translation");
   t.text=[t.more.length?"Options include "+t.more.join(", ")+".":"",t.less.length?"Review or limit: "+t.less.join(", ")+".":""].filter(Boolean).join(" ")||"Review this with a healthcare professional in light of your symptoms and medical history.";
   if(t.conditional)t.text="Only if relevant to your current treatment. "+t.text;
 }
}
const stageNames={"Hypothese":"Hypothesis","Beobachtung":"Observation","Replikation":"Replication","Klinische Relevanz":"Clinical relevance","Handlungsempfehlung":"Recommendation","Offen":"Pending review"};
const studies={"GG-281":["SRL","Sarcalumenin and calcium","Deletion rs58255304 may change the balance of muscle protein isoforms.","rs9924822 is not a reliable substitute. No calcium or magnesium advice follows."],"GG-292":["ERFAD","Tryptophan metabolism","ERFAD may contribute to production of 6-bromotryptophan.","The proposed pathway does not establish a need for tryptophan."],"GG-152":["Inheritance","Short DNA duplications","New duplications of three or four bases may be more often maternal in specific regions.","An individual chip export cannot determine parental origin."],"DGE-B12":["Vitamin B12","Vegan diets","The DGE recommends vitamin B12 supplementation for people following a vegan diet.","This depends on diet, not on genotype. No personalised dosage is implied."]};
function translateEntry(e){
 if(!e)return undefined;
 const r=catalog.get(e.id);
 let [name,title,detail,limit]=r?[r.gene,r.topic,r.evidence,r.scope]:studies[e.id];
 if(e.stage==="Replikation")detail="Further cohorts confirmed an association with 25(OH)D concentration. This does not determine a dose.";
 if(e.stage==="Klinische Relevanz")detail="CPIC considers CYP2C19 phenotype in clopidogrel therapy. A single marker is insufficient.";
 return {id:e.id,area:r?r.category:e.id==="DGE-B12"?"Nutrition":"Genome Gazing",name,title,detail,limit,stage:stageNames[e.stage],sources:e.sources.map(([,url],i)=>[(url.includes("?term=")?"Search · ":"")+new URL(url).hostname+" · "+(i+1),url]),previous:translateEntry(e.previous),changed:e.changed};
}
const entries=original.map(translateEntry);

const strings={...cats,...require("./en-ui.json")};
const translateText=s=>s.replace(new RegExp(Object.keys(strings).sort((a,b)=>b.length-a.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|"),"g"),m=>strings[m]);
const topics={
 "Vitamin B12":["601338 1801222","Eggs, dairy products and fish","Supplement B12 on vegan diets or if animal foods are extremely limited."],
 "Vitamin D":["2282679 10741657 12785878","Oily fish and egg yolk","Sunlight contributes to production. Discuss suspected deficiency before taking supplements."],
 Iron:["855791 1799945 1800562","Lentils, oats and pumpkin seeds","Pair with peppers or fruit. Confirm iron status before supplementation."],
 Magnesium:["4072037","Oats, nuts and beans","Choose whole grains. A genetic variant cannot explain muscle symptoms by itself."],
 "Vitamin C":["","Peppers, broccoli and berries","Add peppers to lentils to help absorb plant iron."],
 Folate:["1801133 1801131","Spinach, lentils and broccoli","MTHFR alone does not establish a need for special supplements."],
 "Vitamin A":["7501331","Carrots, pumpkin and spinach","Prepare with a little oil. Avoid high-dose retinol based on DNA."],
 Calcium:["1801725","Kale, mineral water and fortified drinks","Check the calcium content of milk alternatives."],
 Zinc:["","Wholegrain bread, pumpkin seeds and lentils","Consider sourdough and soaking pulses before cooking."],
 Selenium:["","Fish, eggs and pulses","Plant content varies. Discuss adequacy on vegan diets."],
 Iodine:["","Iodised salt, sea fish and milk","Use iodised salt sparingly. Check fortified alternatives."],
 "Vitamin B2":["","Almonds, mushrooms and whole grains","Include varied sources and consider fortified products."],
 "Omega-3":["174547","Rapeseed oil, walnuts and flaxseed","Oily fish supplies EPA and DHA. Discuss alternatives on a vegan diet."]
};
const stages={"Hypothesis":"Unconfirmed proposal. No personal interpretation.","Observation":"Biomarker association, not a supplement rule.","Replication":"Confirmed in additional groups.","Clinical relevance":"Guideline context. A single chip result cannot determine treatment.","Recommendation":"General guidance for a defined population.","Pending review":"Existing rule awaiting reassessment."};
const knowledge=read("knowledge.js").replace(/  const stages=[\s\S]*?  function mount\(/,"  const stages="+JSON.stringify(stages)+"; function build(){return root.englishEntries;} function mount(");
const atlas=read("atlas.js").replace(/  const topics=[\s\S]*?  const links=/,"  const topics="+JSON.stringify(topics)+"; const links=");
const data={NUTRIGEN_RULES:english,NUTRIGEN_COMBOS:combos,NUTRIGEN_POSITIONS:globalThis.NUTRIGEN_POSITIONS,NUTRIGEN_DIET:foods,englishEntries:entries,Nutrigen08:entries.filter(e=>e.previous).map(e=>e.previous)};
const code="Object.assign(globalThis,"+JSON.stringify(data)+");\n"+translateText(knowledge+"\n"+atlas+"\n"+read("app.js")).replace('visible+" matches"','visible+(visible===1?" match":" matches")');
new Function(code);
const page=translateText(read("index.html").replace('lang="de"','lang="en"').replace(/  <script src=.*\n/g,""))
  .replace("script-src 'self'; style-src 'self';","script-src 'unsafe-inline'; style-src 'unsafe-inline';")
  .replace('<link rel="stylesheet" href="styles.css">',()=>"<style>"+read("styles.css")+"</style>")
  .replace("</head>",()=>"<script>"+code+"</script></head>");
module.exports={data,page,code};

