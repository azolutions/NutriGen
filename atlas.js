"use strict";
(function(root){
  // GRCh37 primary chromosome lengths, UCSC hg19.chrom.sizes
  const lengths=[249250621,243199373,198022430,191154276,180915260,171115067,159138663,146364022,141213431,135534747,135006516,133851895,115169878,107349540,102531392,90354753,81195210,78077248,59128983,63025520,48129895,51304566,155270560,59373566];
  const topics={
    "Vitamin B12":["601338 1801222","Eier, Milchprodukte, Fisch","Bei veganer Kost oder sehr wenigen tierischen Lebensmitteln ein B12-Präparat einplanen und Versorgung fachlich prüfen lassen."],
    "Vitamin D":["2282679 10741657 12785878","Hering, Lachs, Eigelb","Die Haut bildet Vitamin D unter UV-B-Licht. Präparate bei nachgewiesener Unterversorgung erwägen, wenn Ernährung und Eigenbildung nicht reichen."],
    "Eisen":["855791 1799945 1800562","Linsen, Hafer, Kürbiskerne","Mit Paprika oder Obst kombinieren. Eisenpräparate nur bei geklärtem Bedarf, besonders bei Hinweisen auf Eisenüberladung."],
    "Magnesium":["4072037","Hafer, Nüsse, Bohnen","Vollkorn statt Weißmehl wählen. Ein genetischer Hinweis erklärt keine Muskelbeschwerden."],
    "Vitamin C":["","Paprika, Brokkoli, Beeren","Zu einer Linsenmahlzeit rohe Paprika servieren. Vitamin C erleichtert die Aufnahme pflanzlichen Eisens."],
    "Folat":["1801133 1801131","Spinat, Linsen, Brokkoli","Grünes Gemüse schonend garen. Aus MTHFR allein ergibt sich kein Bedarf für spezielle Folatpräparate."],
    "Vitamin A":["7501331","Karotten, Spinat, Kürbis","Mit etwas Rapsöl zubereiten. Keine hoch dosierten Retinolpräparate auf Basis der DNA."],
    "Calcium":["1801725","Grünkohl, calciumreiches Mineralwasser, angereicherte Pflanzendrinks","Bei Milchersatz den Calciumgehalt auf dem Etikett vergleichen."],
    "Zink":["","Vollkornbrot, Kürbiskerne, Linsen","Bei pflanzlicher Kost auch Sauerteigbrot wählen und Hülsenfrüchte vor dem Kochen einweichen."],
    "Selen":["","Fisch, Eier, Hülsenfrüchte","Der Gehalt pflanzlicher Lebensmittel schwankt. Bei veganer Kost die Versorgung mit einer Fachkraft prüfen."],
    "Jod":["","Jodsalz, Seefisch, Milch","Beim Kochen sparsam Jodsalz verwenden. Bei pflanzlichen Alternativen auf Jodzusatz achten. Bei Schilddrüsenerkrankung Präparate vorab abklären."],
    "Vitamin B2":["","Mandeln, Pilze, Vollkorn","Bei pflanzlicher Ernährung auf angereicherte Produkte und abwechslungsreiche Quellen achten."],
    "Omega-3":["174547","Rapsöl, Walnüsse, Leinsamen","Rapsöl im Alltag nutzen. Fettreicher Fisch liefert EPA und DHA. Bei veganer Ernährung die Versorgung mit langkettigen Fettsäuren besprechen."]
  };
  const links=[
    ["DGE · Ernährung","https://www.dge.de/gesunde-ernaehrung/gut-essen-und-trinken/dge-empfehlungen/"],
    ["Pflanzliche Kost 2026","https://www.dge.de/presse/meldungen/2026/auf-welche-naehrstoffe-es-bei-vegetarischer-veganer-ernaehrung-ankommt/"],
    ["B12","https://www.dge.de/wissenschaft/referenzwerte/vitamin-b12"],
    ["Vitamin D","https://www.dge.de/gesunde-ernaehrung/faq/vitamin-d/"],
    ["Meta-Analyse 2026","https://pubmed.ncbi.nlm.nih.gov/42782173/"]
  ];
  function mountAtlas(el, findings, meta, esc, profile){
    const $=s=>el.querySelector(s);
    const source=([name,url])=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name)} ↗</a>`;
    const list=findings.flatMap(item=>(item.rule.markers||[item.rule.rsid]).map(id=>{
      const [chr,pos]=root.NUTRIGEN_POSITIONS[id];
      const topic=item.rule.nutrient||Object.keys(topics).find(t=>topics[t][0].split(" ").includes(id.slice(2)))||item.rule.category;
      return {...item,id,chr,pos,topic};
    })).sort((a,b)=>a.chr-b.chr||a.pos-b.pos);
    const ok=m=>m.status==="matched";
    const status=m=>ok(m)?(m.rule.markers?"Kombination "+m.variant.genotype:m.variant.genotype):({missing:"fehlt",nocall:"No-Call",conflict:"Datenkonflikt",unknown:"unklar",notapplicable:"nicht anwendbar"})[m.status];
    const byTopic=t=>list.filter(m=>m.topic===t);
    const names=[...new Set([...Object.keys(topics),...list.map(m=>m.topic)])];
    const options=arr=>arr.map(x=>`<option>${esc(x)}</option>`).join("");
    let selected=list.find(m=>ok(m)&&topics[m.topic])||list.find(ok)||list[0], topic=selected.topic, chr=0, tab=0;
    el.innerHTML=`<p class="eyebrow">DNA ATLAS &nbsp; / &nbsp; 01–03</p>
      <nav>${["Nährstoff-Check","Wissensgraph","Chromosomen"].map((x,i)=>`<button data-tab="${i}">${x}</button>`).join("")}</nav>
      <section id="check"><label>Ernährungsweise <select id="style">${options(["Keine Angabe","Mischkost","Vegetarisch","Vegan"])}</select></label>
      <label><input type="checkbox" id="rare"> Kaum tierische Lebensmittel</label>
      <label><input type="checkbox" id="sun"> Selten im Freien</label>
      <div id="advice" aria-live="polite"></div><div class="nutrients"></div>
      <p class="muted">Die Zahlen zeigen auswertbare Marker je Thema. Auch ohne Treffer gelten die Ernährungshinweise. Auswahl nur für diese Ansicht und den Ausdruck.</p></section>
      <section id="network"><label>Thema <select id="topic">${options(names)}</select></label>
      <p class="muted">Linien verbinden Marker mit dem Studienthema und den passenden Lebensmitteln bzw. Hinweisen. Sie zeigen keine Kausalität oder Effektstärke.</p>
      <div class="graph"></div></section>
      <section id="genome"><label>Suche <input type="search" placeholder="Gen, rsID oder Thema"></label>
      <label>Chromosom <select id="chr">${options(["Alle",...lengths.map((_,i)=>String(i+1)).slice(0,22),"X","Y"])}</select></label>
      <label><input type="checkbox" id="only"> Nur auswertbar</label>
      <p class="muted">Referenzkarte GRCh37 · Positionen in Basenpaaren. ${/^(37|hg19|GRCh37)$/i.test(meta.build)?"Positionen mit der Datei abgeglichen.":"Anderer oder unbekannter Build. Zuordnung per rsID und Chromosom, ohne Positionsabgleich."} Grün = auswertbar, grau = offen, Gold = Auswahl. X und Y ohne Katalogmarker.</p>
      <div class="tracks"></div><div class="hits"></div></section>
      <aside id="focus"></aside>
      <details><summary>Grundlagen und Quellen · Dezember 2026</summary><p>Für gesunde Erwachsene. Individuelle Erkrankungen und besondere Lebensphasen benötigen eine eigene Beratung. Eine Meta-Analyse von 2026 fand kleine mittlere Gewichtseffekte genetisch angepasster Beratung. Sie belegt keine Dosierung nach DNA. Marker können miteinander zusammenhängen und werden deshalb nicht zu einem Bedarfswert addiert.</p>${links.map(source).join(" · ")}</details>`;
    function check(){
      const style=$("#style").selectedIndex, low=style===3||$("#rare").checked;
      Object.assign(profile,{style,rare:$("#rare").checked,sun:$("#sun").checked});
      const b12=low?"B12 regelmäßig supplementieren und die Versorgung kontrollieren lassen.":style===2?"B12-Quellen prüfen. Bei sehr wenig Milchprodukten und Eiern ist ein B12-Präparat nötig.":"Aus DNA allein ergibt sich keine allgemeine Empfehlung für Vitaminpräparate.";
      $("#advice").innerHTML=`<h3>Dein nächster Schritt</h3><strong>${b12}</strong>
      <p>${low||style===2?"Besonders auf Jod, Calcium, Eisen, Zink, Selen, Vitamin A, B2 und D achten. ":""}${$("#sun").checked?"Wenig Aufenthalt im Freien kann die Vitamin-D-Bildung begrenzen. Besprich deinen Versorgungsstatus.":""}</p>
      <p>Über den Tag etwa 1,5 Liter Wasser oder ungesüßten Tee trinken, fünf Portionen Obst und Gemüse und eine Handvoll Nüsse einplanen. Täglich Vollkorn, mindestens wöchentlich Hülsenfrüchte.${style===1&&!low?" Ein- bis zweimal pro Woche Fisch.":""}</p>
      <b>Ein Beispieltag</b><p>Haferflocken mit Beeren, Walnüssen und ${style===1&&!low?"Naturjoghurt":"calciumangereichertem Sojadrink"}. Mittags Linsensalat mit Paprika, Petersilie und Rapsöl. Abends Kartoffeln und Brokkoli mit ${style===1&&!low?"Lachs":"Tofu"}. Bei Allergien oder Unverträglichkeiten anpassen.</p>`;
      $(".nutrients").innerHTML=Object.entries(topics).map(([name,[,food,note]])=>{
        const group=byTopic(name);
        return `<article><button data-topic="${name}">${name} ↗</button><small>${group.length?group.filter(ok).length+" / "+group.length:"ohne Marker"}</small><p>${food}</p>${note}</article>`;
      }).join("");
    }
    const button=m=>`<button data-id="${m.id}" aria-pressed="${selected===m}">${esc(m.rule.gene)} · ${m.id} <small>${esc(status(m))}</small></button>`;
    function focus(){
      const m=selected;
      $("#focus").hidden=!m||!tab;
      if(!m||!tab)return;
      $("#focus").innerHTML=`<p class="eyebrow">CHR ${m.chr} · ${m.pos.toLocaleString("de-DE")} BP · GRCh37</p>
        <h3>${esc(m.rule.gene)} · ${m.id} · ${esc(status(m))}</h3>
        <strong>${esc(m.rule.topic)}</strong>
        <p>${m.outcome?esc(m.outcome.title+" — "+m.outcome.detail):"Keine persönliche Interpretation möglich."}</p>
        <p>${esc(m.rule.scope)}</p><p>${m.rule.sources.map(source).join(" · ")}</p>
        <button data-jump>${tab===1?"Auf Chromosom "+m.chr+" zeigen":"Im Wissensgraph zeigen"}</button>`;
    }
    function graph(){
      const group=byTopic(topic), info=topics[topic];
      $("#topic").value=topic;
      const n=group.length, h=Math.max(150,n*48);
      const note=info?info[1]:selected?.outcome?selected.rule.action:"Kein auswertbarer Genotyp.";
      $(".graph").innerHTML=`<div class="edges"><svg width="100%" height="${h}" viewBox="0 0 100 ${h}" preserveAspectRatio="none" aria-hidden="true">
        ${group.map((m,i)=>`<path d="M0 ${(i+.5)*h/n} Q55 ${(i+.5)*h/n} 100 ${h/2}" stroke="${m===selected?"#dfaa51":"#93b7a3"}" stroke-width="${m===selected?3:1.4}" fill="none" vector-effect="non-scaling-stroke"/>`).join("")}</svg>
        <div>${group.map(button).join("")||"Kein Marker hinterlegt"}</div></div>
        <div class="hub">${esc(topic)}<br><small>${group.filter(ok).length} von ${n} auswertbar</small></div>
        <div class="leaf"><b>${info?"Lebensmittel":"Kontext zur Auswahl"}</b><br>${esc(note)}</div>`;
      if(info)$(".graph").insertAdjacentHTML("beforeend",`<p>${esc(info[2])}</p>`);
    }
    function genome(){
      const q=$("#genome input").value.trim().toLowerCase();
      const matches=list.filter(m=>(!$("#only").checked||ok(m))&&[m.id,m.topic,m.rule.gene,m.rule.topic].join(" ").toLowerCase().includes(q));
      const hits=matches.filter(m=>!chr||m.chr===chr);
      if(!hits.includes(selected))selected=hits[0];
      $("#chr").selectedIndex=chr;
      $(".tracks").innerHTML=lengths.map((len,i)=>{
        const markers=matches.filter(m=>m.chr===i+1);
        return `<button data-chrom="${i+1}" aria-pressed="${chr===i+1}"><b>${i<22?i+1:i===22?"X":"Y"}</b><svg viewBox="0 0 256 16" aria-hidden="true"><rect x="3" y="4" width="${len/1e6}" height="8" rx="4" fill="#d2dfd7"/>${markers.map(m=>`<circle cx="${3+m.pos/1e6}" cy="8" r="${m===selected?6:3.5}" fill="${m===selected?"#d58413":ok(m)?"#205f4b":"#82918a"}"/>`).join("")}</svg>${markers.length}</button>`;
      }).join("");
      $(".hits").innerHTML=hits.map(button).join("")||"Keine passenden Marker. Suche oder Chromosom ändern.";
    }
    function show(i){
      tab=i;
      ["check","network","genome"].forEach((id,j)=>{
        $("#"+id).hidden=i!==j;
        el.querySelectorAll("nav button")[j].setAttribute("aria-pressed",i===j);
      });
      if(i===1)graph();
      if(i===2)genome();
      focus();
    }
    function choose(t){
      topic=t;
      const group=byTopic(t);
      selected=group.find(ok)||group[0];
      show(1);
    }
    el.onclick=e=>{
      const b=e.target.closest("button");
      if(!b)return;
      const d=b.dataset;
      if(d.tab!==undefined){if(+d.tab===1&&selected)topic=selected.topic;show(+d.tab);}
      if(d.topic){choose(d.topic);el.scrollIntoView();}
      if(d.chrom){chr=chr===+d.chrom?0:+d.chrom;show(2);}
      if(d.id){selected=list.find(m=>m.id===d.id);show(tab);$("#focus").scrollIntoView({block:"nearest"});}
      if(d.jump!==undefined){
        if(tab===1){chr=selected.chr;$("#only").checked=false;$("#genome input").value="";show(2);}
        else{topic=selected.topic;show(1);}
        el.scrollIntoView();
      }
    };
    $("#topic").onchange=e=>choose(e.target.value);
    $("#chr").onchange=e=>{chr=e.target.selectedIndex;show(2);};
    $("#genome input").oninput=()=>{chr=0;show(2);};
    $("#only").onchange=()=>show(2);
    $("#check").onchange=check;
    $("#style").selectedIndex=profile.style||0;
    $("#rare").checked=!!profile.rare;
    $("#sun").checked=!!profile.sun;
    check();show(0);
  }
  root.mountAtlas=mountAtlas;
})(globalThis);

