(function (root) {
  "use strict";

  function normalizeGenotype(value) {
    const cleaned = String(value || "").trim().toUpperCase();
    if (!cleaned || cleaned === "--" || cleaned === "00") return null;
    if (!/^[ACGTDI]{1,2}$/.test(cleaned)) return null;
    return cleaned.split("").sort().join("");
  }

  function parse23andMe(text) {
    const variants = new Map();
    const meta = { totalLines: 0, dataLines: 0, noCalls: 0, malformed: 0, duplicates: 0, build: null, yRows: 0, yCalls: 0, sex: null };
    const lines = String(text || "").replace(/^\uFEFF/, "").split(/\r?\n/);
    meta.totalLines = lines.length;

    for (const raw of lines) {
      const line = raw.trim();
      if (!line) continue;
      if (line.startsWith("#")) {
        const buildMatch = line.match(/(?:build|assembly)\s*(?:name|version)?\s*[:=]?\s*(GRCh\d+|hg\d+|\d+)/i);
        if (buildMatch && !meta.build) meta.build = buildMatch[1];
        continue;
      }

      const cols = line.split(/\s+/);
      if (cols[0].toLowerCase() === "rsid") continue;
      // Y-Chromosom-Zeilen (auch mit internen IDs) zählen, um das Geschlecht abzuleiten.
      if (cols.length >= 4 && cols[1].toUpperCase() === "Y") {
        meta.yRows += 1;
        if (normalizeGenotype(cols[3])) meta.yCalls += 1;
      }
      if (cols.length < 4 || !/^rs\d+$/i.test(cols[0])) {
        meta.malformed += 1;
        continue;
      }

      meta.dataLines += 1;
      const rsid = cols[0].toLowerCase();
      const genotype = normalizeGenotype(cols[3]);
      if (!genotype) meta.noCalls += 1;
      const previous = variants.get(rsid);
      if (previous) {
        meta.duplicates++;
        if (previous.chromosome !== cols[1] || previous.position !== Number(cols[2]) ||
            (previous.genotype && genotype && previous.genotype !== genotype)) previous.invalid = true;
        if (previous.invalid || previous.genotype || !genotype) continue;
      }
      variants.set(rsid, {
        rsid,
        chromosome: cols[1],
        position: Number(cols[2]),
        invalid: !/^[1-9]\d*$/.test(cols[2]) || !Number.isSafeInteger(Number(cols[2])),
        genotype,
        rawGenotype: cols[3]
      });
    }
    // Bei Frauen enthält der Export Y-Zeilen nur als No-Calls, bei Männern echte Genotypen.
    // Ohne genügend Y-Zeilen (z. B. Demo) bleibt das Geschlecht unbestimmt.
    if (meta.yRows >= 20) {
      const share = meta.yCalls / meta.yRows;
      if (share >= 0.5) meta.sex = "male";
      else if (share <= 0.1) meta.sex = "female";
    }
    for (const v of variants.values()) {
      const expected = root.NUTRIGEN_POSITIONS?.[v.rsid];
      if (!expected) continue;
      if (String(expected[0]) !== v.chromosome || v.position > 250000000 ||
          (/^(37|hg19|GRCh37)$/i.test(meta.build) && expected[1] !== v.position)) v.invalid = true;
    }
    return { variants, meta };
  }

  function evaluate(parsed, rules) {
    return rules.map((rule) => {
      // Geschlechtsspezifische Regeln (z. B. Prostata) entfallen, wenn die Datei sicher nicht passt.
      if (rule.sex && parsed.meta.sex && rule.sex !== parsed.meta.sex) return { rule, status: "notapplicable", variant: null, outcome: null };
      const variant = parsed.variants.get(rule.rsid.toLowerCase());
      if (!variant) return { rule, status: "missing", variant: null, outcome: null };
      if (variant.invalid) return { rule, status:"conflict", variant:null, outcome:null };
      if (!variant.genotype) return { rule, status: "nocall", variant, outcome: null };
      const outcome = rule.outcomes[variant.genotype];
      if (!outcome) return { rule, status: "unknown", variant, outcome: null };
      return { rule, status: "matched", variant, outcome: { title: outcome[0], detail: outcome[1], level: outcome[2] } };
    });
  }

  // Kombinationsregeln (z. B. APOE aus zwei Markern). Liefert Befunde im selben
  // Format wie evaluate(); genotype ist der abgeleitete Typ (z. B. „ε3/ε4“).
  function evaluateCombos(parsed, combos) {
    return (combos || []).map((rule) => {
      const variants = rule.markers.map((rsid) => parsed.variants.get(rsid));
      if (variants.some((variant) => !variant)) return { rule, status: "missing", variant: null, outcome: null };
      if (variants.some(v => v.invalid)) return {rule,status:"conflict",variant:null,outcome:null};
      if (variants.some((variant) => !variant.genotype)) return { rule, status: "nocall", variant: null, outcome: null };
      const key = variants.map((variant) => variant.genotype).join("|");
      const type = rule.haplotypes[key];
      const outcome = type && rule.outcomes[type];
      const variant = { rsid: rule.id, genotype: type || key, parts: key };
      if (!outcome) return { rule, status: "unknown", variant, outcome: null };
      return { rule, status: "matched", variant, outcome: { title: outcome[0], detail: outcome[1], level: outcome[2] } };
    });
  }

  function evaluateAll(parsed, rules, combos) {
    return [...evaluate(parsed, rules), ...evaluateCombos(parsed, combos)];
  }

  const CATEGORY_ORDER = ["Klinischer Hinweis", "Medikamente", "Krebsvorsorge", "Herz & Gefäße", "Gehirn & Gedächtnis", "Augen", "Lunge & Leber", "Immunsystem", "Haut & Sonne", "Verdauung", "Mikronährstoffe", "Makronährstoffe", "Blutfette", "Blutzucker", "Energiehaushalt", "Harnsäure", "Fitness & Schlaf", "Genussmittel", "Geschmack"];
  const LEVEL_ORDER = { klinisch: 0, auffaellig: 1, hinweis: 2, neutral: 3 };
  const isNotable = (item) => item.outcome.level !== "neutral";

  // Gruppiert ausgewertete Befunde nach Kategorie (feste Reihenfolge, unbekannte
  // Kategorien alphabetisch dahinter) und sortiert innerhalb nach Dringlichkeit.
  function groupFindings(findings) {
    const groups = new Map();
    for (const item of findings) {
      if (item.status !== "matched") continue;
      const key = item.rule.category;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(item);
    }
    const rank = (category) => {
      const index = CATEGORY_ORDER.indexOf(category);
      return index === -1 ? CATEGORY_ORDER.length : index;
    };
    return [...groups.entries()]
      .sort(([a], [b]) => rank(a) - rank(b) || a.localeCompare(b, "de"))
      .map(([category, items]) => ({
        category,
        items: items.sort((a, b) => LEVEL_ORDER[a.outcome.level] - LEVEL_ORDER[b.outcome.level]),
        notable: items.filter(isNotable).length
      }));
  }

  // Ein Hinweis in diet.js ist entweder ein Text oder { title, text, more, less }.
  function normalizeTip(tip) {
    if (!tip) return null;
    if (typeof tip === "string") return { title: tip.split(/(?<=[.:!?])\s/)[0], text: tip, more: [], less: [], conditional: false };
    return { title: tip.title || tip.text.split(/(?<=[.:!?])\s/)[0], text: tip.text, more: tip.more || [], less: tip.less || [], conditional: Boolean(tip.conditional) };
  }

  // Übersetzt ausgewertete Befunde in einen persönlichen Ernährungsplan:
  //  priorities – die wichtigsten Punkte (nur aus nicht-neutralen Befunden)
  //  more/less  – konkrete Lebensmittel „mehr davon“ / „weniger davon“
  //  themes     – alle Hinweise nach Lebensmittelbereich
  //  labs       – lohnende Messungen und Abklärungen
  // Sensible Befunde (z. B. APOE) fließen nur mit includeSensitive ein.
  function buildDietPlan(findings, dietApi, options = {}) {
    const { THEMES, diet } = dietApi;
    const themes = new Map();
    const labs = new Map();
    const more = new Map();
    const less = new Map();
    const add = (map, key, create, marker) => {
      if (!map.has(key)) map.set(key, create());
      const entry = map.get(key);
      if (!entry.markers.some((known) => known.rsid === marker.rsid)) entry.markers.push(marker);
      return entry;
    };
    for (const item of findings) {
      if (item.status !== "matched") continue;
      if (item.rule.sensitive && !options.includeSensitive) continue;
      const entry = diet[item.rule.rsid];
      if (!entry) continue;
      const marker = { rsid: item.rule.rsid, gene: item.rule.gene, genotype: item.variant.genotype, level: item.outcome.level };
      const tip = normalizeTip(entry.tips[item.variant.genotype]);
      if (tip) {
        if (!themes.has(entry.theme)) themes.set(entry.theme, new Map());
        add(themes.get(entry.theme), tip.text, () => ({ ...tip, theme: entry.theme, markers: [] }), marker);
        for (const food of tip.more) add(more, food, () => ({ name: food, markers: [] }), marker);
        for (const food of tip.less) add(less, food, () => ({ name: food, markers: [] }), marker);
      }
      if (entry.lab && item.outcome.level !== "neutral") add(labs, entry.lab, () => ({ name: entry.lab, markers: [] }), marker);
    }
    const urgency = (markers) => Math.min(...markers.map((marker) => LEVEL_ORDER[marker.level]));
    const byUrgency = (a, b) => urgency(a.markers) - urgency(b.markers);
    const themeRank = (theme) => {
      const index = THEMES.indexOf(theme);
      return index === -1 ? THEMES.length : index;
    };
    const themeList = [...themes.entries()].map(([theme, tips]) => {
      const list = [...tips.values()].sort(byUrgency);
      return { theme, tips: list, urgency: Math.min(...list.map((tip) => urgency(tip.markers))) };
    }).sort((a, b) => a.urgency - b.urgency || themeRank(a.theme) - themeRank(b.theme));
    const allTips = themeList.flatMap((theme) => theme.tips);
    const priorities = allTips
      .filter((tip) => !tip.conditional && urgency(tip.markers) <= LEVEL_ORDER.hinweis)
      .sort((a, b) => byUrgency(a, b) || b.markers.length - a.markers.length || themeRank(a.theme) - themeRank(b.theme))
      .slice(0, 5);
    const foodList = (map) => [...map.values()].sort((a, b) => byUrgency(a, b) || b.markers.length - a.markers.length);
    return {
      priorities,
      more: foodList(more),
      less: foodList(less),
      themes: themeList,
      labs: [...labs.values()].sort((a, b) => byUrgency(a, b) || a.name.localeCompare(b.name, "de"))
    };
  }

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[char]);

  function initBrowser(previous) {
    const $ = (selector) => document.querySelector(selector);
    const fileInput = $("#file-input");
    const dropZone = $("#drop-zone");
    const results = $("#results");
    const emptyState = $("#empty-state");
    const status = $("#status");
    const exportButton = $("#export-json");
    const printButton = $("#print-report");
    const demoButton = $("#load-demo");
    let currentReport = null;
    let state = null;
    let showSensitive = false;
    let activeCategory = "*";


    const pages = Array.from(document.querySelectorAll(".view"));
    const research = $("#research");
    const kb=root.NutrigenKnowledge;
    const entries=kb.build([...root.NUTRIGEN_RULES,...root.NUTRIGEN_COMBOS]);
    const index=new Map(entries.map(x=>[x.id,x]));
    const book=kb.mount(research,entries,escapeHtml,(id,go)=>{
      const card=Array.from(document.querySelectorAll("[data-record]")).find(b=>b.dataset.record===id);
      if(!go)return !!card;
      if(!card)return;
      $("#reset").click();
      $("#search").value=id;
      applyFilters();
      navigate("records");
      card.closest("details").open=true;
      card.scrollIntoView({block:"center"});
    });
    function navigate(id, scroll=true) {
      const current=$("#sections [data-page="+id+"]");
      if(!current||current.disabled)return;
      for(const page of pages)page.hidden=page.id!==id;
      for(const b of document.querySelectorAll("#sections button"))b.setAttribute("aria-pressed",String(b===current));
      $("#page-title").textContent=current.textContent;
      $("#crumb").textContent=state?(state.demo?"DEMO · SYNTHETISCHE DATEN":"LOKALE AUSWERTUNG"):"NUTRIGEN LOKAL";
      $("#file-meta").hidden=id!=="overview";
      if(id==="research")book.refresh();
      if(scroll){window.scrollTo(0,0);$("#page-title").focus({preventScroll:true});}
    }
    function lock(locked){
      for(const b of document.querySelectorAll("#sections button"))b.disabled=locked&&!["home","research"].includes(b.dataset.page);
    }
    $("#preview").onclick=()=>navigate("research");
    $("#sections").onclick=e=>{
      const b=e.target.closest("button");if(b)navigate(b.dataset.page);
    };
    $("#findings").onclick=e=>{
      const b=e.target.closest("[data-record]");
      if(b){navigate("research");book.open(b.dataset.record);if(innerWidth<850)$("#kdetail").scrollIntoView();}
    };
    navigate("home",false);
    $("#highlights").onclick = event => {
      const btn=event.target.closest("button");
      if(!btn)return;
      if(btn.dataset.go==="records"){
        $("#search").value="";
        $("#category").value=activeCategory="*";
        $("#level").value=btn.dataset.level||"all";
        applyFilters();
      }
      navigate(btn.dataset.go);
      if(btn.dataset.tabIndex)$("#atlas [data-tab='"+btn.dataset.tabIndex+"']").click();
    };
    function applyFilters() {
      const query=$("#search").value.trim().toLocaleLowerCase("de");
      const level=$("#level").value;
      let visible = 0;
      for (const group of document.querySelectorAll("#findings .group")) {
        let groupVisible = 0;
        for (const card of group.querySelectorAll(".finding")) {
          const show = (level==="all" || (level==="notable" ? card.dataset.notable==="true" : card.classList.contains("level-"+level))) &&
            (!query || card.textContent.toLocaleLowerCase("de").includes(query));
          card.hidden = !show;
          if (show) groupVisible += 1;
        }
        group.hidden = groupVisible === 0 || (activeCategory !== "*" && group.dataset.category !== activeCategory);
        if (!group.hidden) visible += groupVisible;
      }
      $("#filter-empty").hidden = visible > 0;
      $("#count").textContent=visible+" Treffer";
    }

    let request = 0;
    $("#clear-data").onclick = () => { fileInput.value = ""; location.reload(); };
    async function processFile(file,demo=false,profile={}) {
      if (!file) return;
      const token = ++request;
      fileInput.value="";
      lock(true);
      results.hidden = true;
      $("#kdetail").replaceChildren();
      $("#kq").value="";
      document.body.classList.remove("loaded");
      research.hidden=true;
      $("#highlights").replaceChildren();
      navigate("home",false);
      $("#atlas").onclick = null;
      for(const id of ["atlas","findings","summary","diet","sensitive","file-meta","missing-list","filters"]) $("#"+id).replaceChildren();
      emptyState.hidden = false;
      state = currentReport = null;
      exportButton.disabled = printButton.disabled = true;
      activeCategory = "*";

      const limit = 100 * 1024 * 1024;
      if (file.size > limit) {
        status.textContent = "Datei ist größer als 100 MB. Bitte prüfe, ob es sich um den entpackten 23andMe-Text-Export handelt.";
        status.dataset.kind = "error";
        return;
      }
      status.textContent = `Lese 23andMe lokal …`;
      status.dataset.kind = "working";
      try {
        const parsed = parse23andMe(await file.text());
        if (token !== request) return;
        if (parsed.meta.dataLines < 1) throw new Error("Keine 23andMe-Datenzeilen erkannt.");
        const findings = evaluateAll(parsed, root.NUTRIGEN_RULES, root.NUTRIGEN_COMBOS);
        state = { file, parsed, findings, profile,demo };
        showSensitive = false;
        render();
        lock(false);
        document.body.classList.add("loaded");
        navigate("overview");
        window.scrollTo(0,0);
        status.textContent = `Fertig: ${parsed.meta.dataLines.toLocaleString("de-DE")} Variantenzeilen lokal verarbeitet.`;
        status.dataset.kind = "success";
        exportButton.disabled = false;
        printButton.disabled = false;
      } catch (error) {
        if (token !== request) return;
        status.textContent = `Import fehlgeschlagen: ${error.message}`;
        status.dataset.kind = "error";
      }
    }

    function renderDiet(plan) {
      const { BASELINE } = root.NUTRIGEN_DIET;
      const showMarkers = $("#diet-markers")?.checked ?? false;
      const markerText = markers => markers.map(m =>
        `<span>${escapeHtml(m.gene)} (${escapeHtml(m.genotype)})</span>`
      ).join(", ");
      const priorities = plan.priorities.length
        ? `<div class="diet-priorities">
            <h3>Deine wichtigsten Punkte</h3>
            <ol>${plan.priorities.map((tip) => `<li><strong>${escapeHtml(tip.title)}</strong><div class="marker-line">${markerText(tip.markers)}</div></li>`).join("")}</ol>
          </div>`
        : "";
      const foodColumn = (title, items, kind) => items.length
        ? `<div class="food-col food-${kind}"><h4>${title}</h4><ul>${items.map((food) => `<li><span>${escapeHtml(food.name)}</span><span class="marker-line">${markerText(food.markers)}</span></li>`).join("")}</ul></div>`
        : "";
      const foods = plan.more.length || plan.less.length
        ? `<div class="food-lists">${foodColumn("Mehr davon", plan.more, "more")}${foodColumn("Weniger davon", plan.less, "less")}</div>`
        : "";
      const baseline = `
        <div class="diet-baseline">
          <h3>Grundlage für alle</h3>
          <p>${escapeHtml(BASELINE.intro)}</p>
          <ul>${BASELINE.points.map(([title, text]) => `<li><strong>${escapeHtml(title)}:</strong> ${escapeHtml(text)}</li>`).join("")}</ul>
          <p class="diet-source">Grundlage: <a href="${escapeHtml(BASELINE.source[1])}" target="_blank" rel="noopener noreferrer">${escapeHtml(BASELINE.source[0])}</a></p>
        </div>`;
      const themes = plan.themes.length
        ? `<div class="diet-themes">${plan.themes.map((theme) => `
            <article class="diet-theme">
              <h4>${escapeHtml(theme.theme)}</h4>
              <ul>${theme.tips.map((tip) => `<li><p><strong>${escapeHtml(tip.title)}</strong> ${escapeHtml(tip.text.startsWith(tip.title) ? tip.text.slice(tip.title.length).trim() : tip.text)}</p><div class="marker-line">${markerText(tip.markers)}</div></li>`).join("")}</ul>
            </article>`).join("")}</div>`
        : `<p class="diet-none">Aus den ausgewerteten Markern ergeben sich keine besonderen Akzente – die Grundlage oben passt für dich ohne Anpassung.</p>`;
      const labs = plan.labs.length
        ? `<div class="diet-labs"><h3>Diese Messungen und Abklärungen könnten sich lohnen</h3><p class="muted">Bei der nächsten Vorsorge ansprechen. Laborwerte sagen mehr über deine tatsächliche Gesundheit als Gene.</p>
            <ul>${plan.labs.map((lab) => `<li><strong>${escapeHtml(lab.name)}</strong><div class="marker-line">${markerText(lab.markers)}</div></li>`).join("")}</ul></div>`
        : "";
      $("#diet").innerHTML = `
        <div class="diet-head"><p class="eyebrow">ERNÄHRUNG</p><h2>Was bedeutet das für meine Ernährung?</h2>
          <label class="marker-choice"><input id="diet-markers" type="checkbox" ${showMarkers?"checked":""}> Gene und Genotypen anzeigen</label></div>
        ${priorities}
        ${foods}
        <h3 class="diet-subhead">Deine Hinweise im Detail</h3>
        ${themes}
        ${baseline}
        ${labs}
        <p class="diet-disclaimer">Diese Hinweise ergänzen die Grundlage, sie ersetzen keine Ernährungsberatung. Bei Erkrankungen, Schwangerschaft, Essstörungen oder Medikamenteneinnahme gilt ärztlicher Rat vorrangig. Supplemente nur nach Messung und Rücksprache.</p>`;
    }

    function buildReport(file, parsed, findings, plan) {
      return {
        generatedAt: new Date().toISOString(),
        localOnly: true,
        version: "0.10", knowledgeVersion: kb.version, knowledgeDate:kb.date, synthetic:state.demo,
        meta: parsed.meta,
        sensitiveShown: showSensitive,
        findings: findings.map(({ rule, status: itemStatus, variant, outcome }) => ({
          rsid: rule.rsid, gene: rule.gene, topic: rule.topic, category: rule.category,
          stage:index.get(rule.rsid).stage, sources:index.get(rule.rsid).sources, evidence: rule.evidence, status: itemStatus, genotype: variant?.genotype || null,
          result: outcome?.title || null, interpretation: outcome?.detail || null,
          action: itemStatus === "matched" ? rule.action : null
        })),
        nutrition: plan
      };
    }

    function render() {
      const { file, parsed } = state;
      // Sensible Befunde (APOE) bleiben bis zur ausdrücklichen Zustimmung komplett außen vor –
      // auch in Zählern, Ernährungsplan und Export.
      const hidden = state.findings.filter((item) => item.rule.sensitive && !showSensitive);
      const findings = state.findings.filter((item) => !hidden.includes(item));
      emptyState.hidden = true;
      results.hidden = false;
      const plan = buildDietPlan(findings, root.NUTRIGEN_DIET, { includeSensitive: showSensitive });
      currentReport = buildReport(file, parsed, findings, plan);
      $("#sensitive").innerHTML = hidden.length
        ? `<div class="sensitive-box"><div><strong>Ausgeblendet: ${hidden.map((item) => escapeHtml(item.rule.sensitiveLabel)).join(", ")}</strong>
            <p>Viele Menschen möchten bewusst nicht wissen, ob sie ein erhöhtes Alzheimer-Risiko tragen – das Ergebnis lässt sich nicht „ungesehen“ machen und ändert keine Behandlung. Überlege in Ruhe, ob du es sehen möchtest; eine genetische Beratung kann helfen.</p></div>
            <button type="button" id="show-sensitive">Ich möchte diesen Befund sehen</button></div>`
        : showSensitive ? '<button id="show-sensitive">APOE wieder ausblenden</button>' : "";
      const matched = findings.filter((item) => item.status === "matched");
      const clinical = matched.filter((item) => item.outcome.level === "klinisch");
      const missing = findings.filter((item) => item.status !== "matched");
      $("#summary").innerHTML = `
        <article><strong>${parsed.meta.dataLines.toLocaleString("de-DE")}</strong><span>Variantenzeilen</span></article>
        <article><strong>${matched.length}</strong><span>auswertbare Merkmale</span></article>
        <article><strong>${clinical.length}</strong><span>Bestätigung empfohlen</span></article>
        <article><strong>${missing.length}</strong><span>nicht auswertbar</span></article>`;
      $("#file-meta").textContent = `23andMe · ${(file.size / 1024 / 1024).toFixed(1)} MB${parsed.meta.build ? ` · ${parsed.meta.build}` : ""} · ${parsed.meta.noCalls.toLocaleString("de-DE")} No-Calls${parsed.meta.sex ? ` · laut Y-Chromosom-Daten ${parsed.meta.sex === "male" ? "männlich" : "weiblich"}` : ""}`;

      root.mountAtlas($("#atlas"),findings,parsed.meta,escapeHtml,state.profile);
      renderDiet(plan);
      const groups = groupFindings(findings);
      const renderCard = (item) => {
        const { rule, variant, outcome } = item;
        const sources = index.get(rule.rsid).sources.map(([label, url]) => `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>`).join(" · ");
        return `<article class="finding level-${outcome.level}" data-notable="${isNotable(item)}">
          <details class="fold"><summary><span class="finding-head"><span><span class="category">${escapeHtml(rule.gene)}</span><b>${escapeHtml(rule.topic)}</b></span><span class="genotype">${escapeHtml(rule.rsid)} · ${escapeHtml(variant.genotype)}</span></span>
          <span class="result-title">${escapeHtml(outcome.title)}</span></summary>
          <p>${escapeHtml(outcome.detail)}</p>
          <div class="note"><strong>Einordnung:</strong> ${escapeHtml(rule.scope)}</div>
          <div class="action"><strong>Sicherer nächster Schritt:</strong> ${escapeHtml(rule.action)}</div>
          <details><summary>Evidenz und Quellen</summary><p><strong>${escapeHtml(rule.gene)}</strong> · Evidenz: ${escapeHtml(rule.evidence)}</p><p>${sources}</p></details>
          <button data-record="${escapeHtml(rule.rsid)}">Wissen · ${escapeHtml(index.get(rule.rsid).stage)} →</button></details>
        </article>`;
      };
      const notableTotal = groups.reduce((sum, group) => sum + group.notable, 0);
      const chip = (value,label,count) => `<option value="${escapeHtml(value)}">${escapeHtml(label)} (${count})</option>`;
      if (activeCategory !== "*" && !groups.some((group) => group.category === activeCategory)) activeCategory = "*";

      $("#filters").innerHTML = `
        <input type="search" aria-label="Befunde durchsuchen" id="search" placeholder="Gen, rsID oder Begriff …">
        <select id="category" aria-label="Themenbereich">${chip("*","Alle Themen",matched.length)}${groups.map(g=>chip(g.category,g.category,g.items.length)).join("")}</select>
        <select id="level" aria-label="Einordnung"><option value="all">Alle Befunde</option><option value="notable">Hinweise und Auffälliges (${notableTotal})</option><option value="klinisch">Bestätigung empfohlen</option><option value="neutral">Neutral</option></select>
        <output id="count" aria-live="polite"></output><button id="reset">Zurücksetzen</button>`;
      $("#category").value=activeCategory;
      $("#highlights").innerHTML=`<div class="next">
        <button data-go="records" data-level="${clinical.length?"klinisch":"all"}"><small>01 · BEFUNDE ↗</small><b>${clinical.length?"Bestätigung empfohlen":"Befunde durchsuchen"}</b>${clinical.length?clinical.map(x=>escapeHtml(x.rule.gene)).join(" · "):matched.length+" auswertbare Merkmale"}</button>
        <button data-go="diet"><small>02 · ERNÄHRUNG ↗</small><b>${plan.priorities.length?"Deine Schwerpunkte":"Ernährung im Alltag"}</b>${escapeHtml(plan.priorities[0]?.title||"Lebensmittel und Basisempfehlungen")}</button>
        <button data-go="atlas" data-tab-index="0"><small>03 · NÄHRSTOFF-CHECK ↗</small><b>Beispieltag anpassen</b>Ernährungsweise wählen und passende Quellen entdecken.</button>
      </div>`;
      $("#findings").innerHTML = groups.map((group) => `
        <section class="group" data-category="${escapeHtml(group.category)}">
          <h3 class="group-title">${escapeHtml(group.category)} <span>${group.items.length} ${group.items.length === 1 ? "Merkmal" : "Merkmale"}${group.notable ? ` · ${group.notable} mit Hinweis` : ""}</span></h3>
          <div class="group-items">${group.items.map(renderCard).join("")}</div>
        </section>`).join("") + `<p id="filter-empty" class="filter-empty" hidden>Für diese Auswahl gibt es keine Hinweise oder auffälligen Befunde.</p>`;
      applyFilters();
      book.refresh();

      $("#missing-list").innerHTML = missing.map((item) => `<li><code>${escapeHtml(item.rule.rsid)}</code> ${escapeHtml(item.rule.topic)} – ${item.status === "conflict" ? "Positions- oder Datenkonflikt" : item.status === "missing" ? "nicht im Export" : item.status === "nocall" ? "No-Call" : item.status === "notapplicable" ? "betrifft nur Männer" : "Genotyp nicht zugeordnet"}</li>`).join("");
    }

    $("#sensitive").addEventListener("click", (event) => {
      if (event.target.id !== "show-sensitive" || !state) return;
      showSensitive = !showSensitive;
      render();
    });
    $("#filters").oninput = () => {
      activeCategory=$("#category").value;
      applyFilters();
    };
    $("#filters").onclick = event => {
      if(event.target.id!=="reset")return;
      $("#category").value=activeCategory="*";
      $("#level").value="all";
      $("#search").value="";
      applyFilters();
    };
    fileInput.addEventListener("change", () => processFile(fileInput.files[0]));
    demoButton.addEventListener("click", () => {
      const demoLines = root.NUTRIGEN_RULES.map((rule, index) => {
        const [x, y] = rule.alleles;
        return `${rule.rsid}\t${rule.hg19.join("\t")}\t${index % 2 ? x + y : x + x}`;
      });
      for (const combo of root.NUTRIGEN_COMBOS || []) {
        for (const rsid of combo.markers) demoLines.push(`${rsid}\t${root.NUTRIGEN_POSITIONS[rsid].join("\t")}\t${combo.alleles[rsid][0].repeat(2)}`);
      }
      const demo = ["# Synthetische Testdaten – keine Person", "# build 37", ...demoLines].join("\n");
      processFile(new File([demo], "synthetische-demo.txt", { type: "text/plain" }),true);
    });
    dropZone.addEventListener("click", () => fileInput.click());
    dropZone.addEventListener("keydown", (event) => { if (event.key === "Enter" || event.key === " ") fileInput.click(); });
    for (const eventName of ["dragenter", "dragover"]) dropZone.addEventListener(eventName, (event) => { event.preventDefault(); dropZone.classList.add("dragging"); });
    for (const eventName of ["dragleave", "drop"]) dropZone.addEventListener(eventName, (event) => { event.preventDefault(); dropZone.classList.remove("dragging"); });
    dropZone.addEventListener("drop", (event) => processFile(event.dataTransfer.files[0]));
    let closed=[];
    window.onbeforeprint=()=>{
      if(closed.length)return;
      closed=Array.from(document.querySelectorAll("#records details:not([open])"));
      closed.forEach(d=>d.open=true);
    };
    window.onafterprint=()=>closed.splice(0).forEach(d=>d.open=false);
    const language=$("#language");
    if(language)language.onclick=()=>{
      ++request;
      root.switchLanguage(state ? {file:state.file,demo:state.demo,profile:state.profile}:null);
    };
    if(previous?.file)processFile(previous.file,previous.demo,previous.profile);
    printButton.addEventListener("click", () => window.print());
    exportButton.addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(currentReport, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "nutrigen-lokal-bericht.json";
      link.click();
      URL.revokeObjectURL(url);
    });
  }

  const api = { normalizeGenotype, parse23andMe, evaluate, evaluateCombos, evaluateAll, groupFindings, buildDietPlan, normalizeTip, CATEGORY_ORDER };
  root.NutrigenApp = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof document !== "undefined") {
    if(root.switchLanguage) root.startNutrigen=initBrowser;
    else document.addEventListener("DOMContentLoaded", ()=>initBrowser());
  }
})(typeof window !== "undefined" ? window : globalThis);
