"use strict";
(function(root){
  const version="0.10", date="2026-12-17";
  const stages={
    "Hypothese":"Vorgeschlagener Mechanismus aus Genome Gazing. Keine persönliche Auswertung.",
    "Beobachtung":"Studie zu einem Zusammenhang. Keine individuelle Bedarfsprognose.",
    "Replikation":"Die verlinkte Arbeit dokumentiert eine Bestätigung in weiteren Gruppen.",
    "Klinische Relevanz":"Ein Leitlinienbezug ist dokumentiert. Ein Rohdatenmarker genügt nicht für eine Therapieentscheidung.",
    "Handlungsempfehlung":"Allgemeine Empfehlung einer Fachgesellschaft für die genannte Gruppe.",
    "Offen":"Der bisherige Regeltext ist übernommen. Die Evidenzstufe wurde nicht einzeln neu geprüft."
  };
  const pub=id=>"https://pubmed.ncbi.nlm.nih.gov/"+id+"/";
  const conjectures=[
    [281,"SRL","Sarcalumenin und Calcium","Die Deletion rs58255304 könnte das Verhältnis verschiedener Formen des Muskelproteins beeinflussen.","rs9924822 ist kein sicherer Ersatz. Daraus lässt sich kein Bedarf an Calcium oder Magnesium ableiten."],
    [292,"ERFAD","Tryptophan im Stoffwechsel","ERFAD könnte zur Bildung von 6-Bromtryptophan beitragen.","Der vermutete Mechanismus begründet keine Einnahme von Tryptophan."],
    [152,"Vererbung","Kurze DNA-Verdopplungen","In bestimmten Regionen könnten neue Verdopplungen von drei oder vier Basenpaaren häufiger mütterlichen Ursprungs sein.","Ein einzelner DNA-Chip-Export kann diese Herkunft nicht bestimmen."]
  ];
  function build(rules){
    if(!root.Nutrigen08 && typeof require==="function")require("./snapshot-08.js");
    const frozen=new Map(root.Nutrigen08.map(x=>[x.id,x]));
    const baseline=rules.map(r=>({id:r.rsid,name:r.gene,title:r.topic,area:r.category,stage:"Offen",detail:r.evidence,limit:r.scope,sources:r.sources}));
    for(const [id,name,title,detail,limit] of conjectures)baseline.push({id:"GG-"+id,name,title,detail,limit,area:"Genome Gazing",stage:"Hypothese",sources:[["Claude Conjectures · "+id,"https://conjectures.claude.com/genome-gazing/"+id]]});
    const entries=baseline.map((item,i)=>{
      const extra={};
      if(rules[i]?.research)Object.assign(extra,{stage:"Beobachtung",detail:"Studienmarker für "+rules[i].nutrient+". "+item.detail});
      if(["rs2282679","rs12785878","rs10741657"].includes(item.id))
        Object.assign(extra,{stage:"Replikation",detail:"Der Zusammenhang mit der 25(OH)D-Konzentration wurde in weiteren Kohorten bestätigt. Eine individuelle Dosis folgt daraus nicht.",sources:[...item.sources,["Wang et al. · Replikationskohorten",pub(20541252)]]});
      if(["rs4244285","rs12248560"].includes(item.id))
        Object.assign(extra,{stage:"Klinische Relevanz",detail:"Die CPIC-Leitlinie zu Clopidogrel berücksichtigt den CYP2C19-Phänotyp. Änderungen der Medikation gehören in ärztliche Hand.",sources:[...item.sources,["CPIC · Clopidogrel 2022",pub(35034351)]]});
      const previous=frozen.get(item.id);
      const current={...item,...extra};
      const changed=!previous||Object.keys(current).some(key=>JSON.stringify(current[key])!==JSON.stringify(previous[key]));
      return {...current,previous,changed};
    });
    entries.push({id:"DGE-B12",name:"Vitamin B12",title:"Vegane Ernährung",area:"Ernährung",stage:"Handlungsempfehlung",detail:"Die DGE empfiehlt bei veganer Ernährung ein Vitamin-B12-Präparat.",limit:"Diese Empfehlung richtet sich nach der Ernährungsweise und gilt unabhängig vom Genotyp. Keine individuelle Dosierung.",sources:[["DGE · Nahrungsergänzungsmittel","https://www.dge.de/gesunde-ernaehrung/faq/nahrungsergaenzungsmittel"]],changed:true});
    return entries;
  }
  function mount(el,entries,esc,back){
    const $=s=>el.querySelector(s);
    const option=x=>`<option>${esc(x)}</option>`;
    el.innerHTML=`<div class="kb-head"><div><p class="eyebrow">WISSENSDATENBANK · V${version}</p><h2>Forschung & Evidenz</h2></div><button id="save-kb">Katalog als JSON ↓</button></div>
    <p>Öffentlicher Regelkatalog ohne persönliche Ergebnisse. Stand 17.12.2026</p>
    <details class="method"><summary>Einstufung und Versionsvergleich</summary><p>Aus dem <a href="https://conjectures.claude.com/genome-gazing" target="_blank" rel="noopener noreferrer">Genome-Gazing-Katalog ↗</a> wurden 270 Titel gesichtet und drei Hypothesen aufgenommen. Suche nach „Genome Gazing“, um sie zu lesen.</p><p>Die fünf Evidenztypen beschreiben die jeweilige Aussage. „Offen“ bezeichnet übernommene Regeln ohne neue Einzelprüfung. Die Ansicht 0.8 zeigt einen fest gespeicherten, rekonstruierten Stand des früheren Katalogs. Verglichen werden die redaktionellen Ergänzungen in 0.10.</p>
    ${Object.entries(stages).map(([k,v])=>`<p><b>${k}</b> · ${v}</p>`).join("")}</details>
    <div class="kb-tools"><input id="kq" type="search" aria-label="Katalog durchsuchen" placeholder="Gen, rsID, Thema, Quelle …"><select id="ks" aria-label="Evidenztyp"><option value="">Alle Evidenztypen</option>${Object.keys(stages).map(option).join("")}</select><select id="kv" aria-label="Version"><option value="all">0.10 · Alle Einträge</option><option value="diff">Neu & geändert</option><option value="old">0.8 · Vorher</option></select><button id="kreset">Zurücksetzen</button></div>
    <div class="kb-grid"><div><output id="kn" aria-live="polite"></output><div id="klist"></div></div><article id="kdetail"></article></div>`;
    let selected="rs2282679", visible=[];
    function detail(){
      const x=visible.find(e=>e.id===selected);
      for(const b of el.querySelectorAll("[data-item]"))b.setAttribute("aria-pressed",String(b.dataset.item===selected));
      $("#kdetail").innerHTML=x?`<small>${esc(x.area)} · ${esc(x.id)}</small><h3>${esc(x.title)}</h3><span class="badge">${esc(x.stage)}</span>
        <p>${esc(x.detail)}</p><h4>Grenzen der Aussage</h4><p>${esc(x.limit)}</p>
        <h4>Quellen</h4>${x.sources.map(([label,url])=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`).join("")}
        <h4>Versionsverlauf</h4>${$("#kv").value==="old"?"0.8 · Vorheriger Bestand":x.changed?x.previous?"0.10 · "+esc(x.stage)+"<br>0.8 · "+esc(x.previous.detail):"0.10 · Neu im Katalog":"0.10 · Unverändert aus 0.8"}
        ${back(x.id)?'<button id="to-record">Zum persönlichen Befund →</button>':""}`:"Keine Einträge für diese Auswahl.";
      if($("#to-record"))$("#to-record").onclick=()=>back(x.id,true);
    }
    function render(){
      const q=$("#kq").value.trim().toLowerCase(),stage=$("#ks").value,mode=$("#kv").value;
      visible=(mode==="old"?root.Nutrigen08:entries).filter(x=>(mode!=="diff"||x.changed)&&(!stage||x.stage===stage)&&[x.name,x.title,x.area,x.id,x.detail,...x.sources.flat()].join(" ").toLowerCase().includes(q));
      if(!visible.some(x=>x.id===selected))selected=visible[0]?.id;
      $("#kn").textContent=visible.length+" Einträge";
      $("#klist").innerHTML=visible.map(x=>`<button data-item="${esc(x.id)}"><b>${esc(x.name)}</b> · ${esc(x.id)}<small>${esc(x.title)} · ${esc(x.stage)}</small></button>`).join("");
      detail();
      const active=$("#klist [aria-pressed=true]");
      $("#klist").scrollTop=active?active.offsetTop:0;
    }
    function open(id){
      $("#ks").value=$("#kq").value="";
      $("#kv").value="all";selected=id||"rs2282679";render();
    }
    $(".kb-tools").oninput=render;
    $("#kreset").onclick=()=>open();
    $("#klist").onclick=e=>{
      const b=e.target.closest("button");if(!b)return;
      selected=b.dataset.item;detail();
      if(innerWidth<850)$("#kdetail").scrollIntoView();
    };
    $("#save-kb").onclick=()=>{
      const a=document.createElement("a");
      a.href=URL.createObjectURL(new Blob([JSON.stringify({version,date,stages,entries},null,2)],{type:"application/json"}));
      a.download="Nutrigen-Wissen-0.10.json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
    };
    open();
    return {open,refresh:detail};
  }
  root.NutrigenKnowledge={version,date,stages,build,mount};
  if(typeof module!=="undefined")module.exports=root.NutrigenKnowledge;
})(globalThis);

