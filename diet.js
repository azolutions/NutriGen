(function (root) {
  "use strict";

  // Ernährungsebene: übersetzt Genotypen in alltagstaugliche, konkrete Hinweise.
  // Grundsätze:
  //  - Die allgemeine, evidenzbasierte Grundernährung (BASELINE) gilt für alle und wiegt
  //    schwerer als jede Genvariante. Genotypen setzen nur Akzente.
  //  - Keine Supplement-Dosierungen; Lebensmittel und Messungen statt Pillen.
  //  - tips: Genotyp → Hinweis. Ein Hinweis ist { title, text, more, less }:
  //      title  kurze Handlungsanweisung (erscheint unter „Deine wichtigsten Punkte“)
  //      more   konkrete Lebensmittel „Mehr davon“
  //      less   konkrete Lebensmittel „Weniger davon“
  //      conditional  gilt nur unter einer Bedingung (z. B. Medikamenteneinnahme) –
  //                   erscheint nicht unter den wichtigsten Punkten
  //    Fehlender Genotyp-Schlüssel = kein spezieller Hinweis.
  //  - theme: Lebensmittelbereich; null bei Markern ohne Ernährungsbezug.
  //  - lab: Messung/Abklärung, die sich lohnt, sobald der Befund nicht „neutral“ ist.

  const THEMES = [
    "Vitamine & Mineralstoffe",
    "Medikamente & Ernährung",
    "Gluten",
    "Milch & Milchprodukte",
    "Getränke: Kaffee & Alkohol",
    "Zucker, Getreide & Kohlenhydrate",
    "Fette & Öle",
    "Fleisch, Fisch & Purine",
    "Gemüse, Hülsenfrüchte & Geschmack",
    "Sättigung & Körpergewicht",
    "Mahlzeitenrhythmus"
  ];

  const BASELINE = {
    intro: "Für fast alle Menschen ist dieselbe Grundernährung die beste. Deine Genvarianten verschieben nur einzelne Akzente – sie ersetzen diese Basis nicht.",
    points: [
      ["Pflanzen als Basis", "Täglich reichlich Gemüse und Obst („5 am Tag“, davon mehr Gemüse), regelmäßig Hülsenfrüchte und täglich eine kleine Handvoll Nüsse."],
      ["Vollkorn statt Weißmehl", "Vollkornbrot, Haferflocken, Naturreis und Vollkornnudeln sättigen länger und liefern Ballaststoffe."],
      ["Gute Fette", "Raps- und Olivenöl statt Butter oder Schmalz; etwa einmal pro Woche Fisch, gern fetten Seefisch."],
      ["Fleisch in Maßen", "Höchstens etwa 300 g Fleisch und Wurst pro Woche; verarbeitetes Fleisch möglichst selten."],
      ["Trinken", "Vor allem Wasser und ungesüßten Tee. Zuckergetränke meiden; Alkohol so wenig wie möglich – es gibt keine gesundheitlich unbedenkliche Menge."],
      ["Sparsam", "Zucker, Salz und stark verarbeitete Fertigprodukte."]
    ],
    source: ["DGE: Gut essen und trinken – Empfehlungen", "https://www.dge.de/gesunde-ernaehrung/"]
  };

  // ---------- wiederverwendete Hinweise ----------
  const VITAMIN_D = {
    title: "Vitamin-D-Versorgung im Alltag einschätzen",
    text: "Fettreicher Fisch liefert Vitamin D. Bei geringer Eigenbildung und weiteren Risikofaktoren fachlich klären, ob eine Messung sinnvoll ist. Der Genotyp allein begründet weder einen Test noch ein Präparat.",
    more: ["fetter Seefisch – Lachs, Hering, Makrele (1- bis 2-mal pro Woche)", "Eier", "UV-belichtete Pilze"],
    less: []
  };
  const FOLATE = {
    title: "Täglich grünes Blattgemüse und Hülsenfrüchte für Folat",
    text: "Folat ist hitzeempfindlich – Gemüse schonend garen oder auch roh essen. Bei Kinderwunsch die allgemeine Folsäure-Empfehlung ärztlich besprechen.",
    more: ["grünes Blattgemüse (Spinat, Feldsalat, Grünkohl, Mangold)", "Brokkoli, Rosenkohl", "Hülsenfrüchte (Linsen, Kichererbsen, Bohnen)", "Haferflocken, Vollkornbrot"],
    less: []
  };
  const TRIGLYCERIDES = {
    title: "Zucker, Weißmehl und Alkohol begrenzen (Triglyceride)",
    text: "Triglyceride reagieren besonders auf Zucker, Weißmehl und Alkohol. Fetter Seefisch senkt sie.",
    more: ["Haferflocken, Vollkornbrot", "fetter Seefisch – Lachs, Hering, Makrele (1- bis 2-mal pro Woche)"],
    less: ["Zuckergetränke (Limonade, Cola, Fruchtsaft)", "Süßigkeiten und Gebäck", "Weißbrot und helle Nudeln", "Alkohol"]
  };
  const WEIGHT = {
    title: "Sättigende, ballaststoff- und eiweißreiche Mahlzeiten; viel Bewegung",
    text: "Die Variante macht Gewichtszunahme etwas wahrscheinlicher, aber nicht unvermeidlich. Regelmäßige Bewegung schwächt den genetischen Effekt in Studien deutlich ab.",
    more: ["Hülsenfrüchte (Linsen, Kichererbsen, Bohnen)", "Magerquark, Joghurt", "Eier", "Gemüse zu jeder Mahlzeit (halber Teller)", "Haferflocken, Vollkornbrot"],
    less: ["stark verarbeitete Snacks (Chips, Riegel)", "Zuckergetränke (Limonade, Cola, Fruchtsaft)", "Süßigkeiten und Gebäck"]
  };
  const CELIAC = {
    title: "Nicht glutenfrei essen ohne Diagnose – bei Beschwerden erst testen",
    text: "Bei Beschwerden (Durchfall, Blähungen, Eisenmangel, Müdigkeit) zuerst auf Zöliakie testen lassen, solange du noch normal glutenhaltig isst – sonst werden die Tests falsch negativ.",
    more: [],
    less: []
  };
  const HFE_CARRIER = {
    title: "Keine Eisenpräparate ohne Laborbefund",
    text: "Als möglicher HFE-Träger keine Eisenpräparate und keine eisenangereicherten Produkte ohne Laborbefund. Eine besondere Diät ist nicht nötig.",
    more: [],
    less: ["Eisenpräparate und eisenangereicherte Produkte (ohne Befund)"]
  };
  const COFFEE_SLOW = {
    title: "Kaffee nur vormittags, danach koffeinfrei",
    text: "Koffein wirkt bei dir wahrscheinlich länger oder stärker. Ab dem frühen Nachmittag auf Entkoffeiniertes oder Kräutertee umsteigen, besonders wenn der Schlaf leidet.",
    more: ["Entkoffeinierter Kaffee, Kräutertee (ab mittags)"],
    less: ["Kaffee, Cola, Energydrinks, Schwarz- und Grüntee am Nachmittag und Abend"]
  };
  const B12 = {
    title: "Vitamin B12 über tierische Lebensmittel sichern; vegan immer ergänzen",
    text: "Vitamin B12 steckt fast nur in tierischen Lebensmitteln. Bei veganer Ernährung ist ein B12-Präparat für alle notwendig – unabhängig vom Genotyp.",
    more: ["Milchprodukte", "Eier", "Fisch"],
    less: []
  };
  const IRON_LOW = {
    title: "Eisenreich essen und Eisen geschickt kombinieren",
    text: "Pflanzliches Eisen zusammen mit Vitamin-C-reichem Obst oder Gemüse essen; Kaffee und schwarzen Tee lieber zwischen den Mahlzeiten trinken. Liegen zugleich HFE-Varianten vor, zuerst die Laborwerte abwarten.",
    more: ["Hülsenfrüchte (Linsen, Kichererbsen, Bohnen)", "Haferflocken, Hirse, Kürbiskerne", "Paprika, Zitrusfrüchte oder Beeren zur Mahlzeit", "Fleisch in Maßen"],
    less: ["Kaffee und Schwarztee direkt zur Mahlzeit"]
  };
  const OMEGA3 = {
    title: "Omega-3 direkt aus Fisch statt nur aus Pflanzenölen",
    text: "Langkettige Omega-3-Fettsäuren (EPA, DHA) eher direkt aufnehmen, statt dich auf die Umwandlung aus Pflanzenölen zu verlassen. Bei veganer Kost Algenöl-Produkte ärztlich besprechen.",
    more: ["fetter Seefisch – Lachs, Hering, Makrele (1- bis 2-mal pro Woche)", "Raps-, Lein- und Olivenöl, Walnüsse"],
    less: []
  };
  const VITAMIN_A = {
    title: "Vitamin A auch aus tierischen Quellen; Gemüse mit etwas Öl",
    text: "Beta-Carotin wird bei dir wahrscheinlich schlechter zu Vitamin A umgewandelt. Carotinoidreiches Gemüse immer mit etwas Fett essen – das verbessert die Aufnahme deutlich.",
    more: ["Eier", "Milchprodukte", "Fisch", "Karotten, Kürbis, Süßkartoffel mit etwas Öl"],
    less: []
  };
  const LPA = {
    title: "Herzgesund essen: gesättigte Fette durch Pflanzenöle ersetzen",
    text: "Lp(a) selbst lässt sich durch Ernährung kaum senken. Umso mehr lohnt es sich, die übrigen Risikofaktoren (LDL, Blutdruck) zu senken.",
    more: ["Raps-, Lein- und Olivenöl, Walnüsse", "Gemüse zu jeder Mahlzeit (halber Teller)", "Hülsenfrüchte (Linsen, Kichererbsen, Bohnen)"],
    less: ["Butter, Sahne, Wurst, fettes Fleisch", "salzreiche Fertigprodukte"]
  };
  const DIABETES = {
    title: "Ballaststoffreiche Kohlenhydrate statt Zucker und Weißmehl",
    text: "Lebensstil-Programme senken das Diabetesrisiko auch bei dieser Veranlagung deutlich. Gewicht im gesunden Bereich halten und täglich bewegen.",
    more: ["Haferflocken, Vollkornbrot", "Hülsenfrüchte (Linsen, Kichererbsen, Bohnen)", "Gemüse zu jeder Mahlzeit (halber Teller)"],
    less: ["Zuckergetränke (Limonade, Cola, Fruchtsaft)", "Weißbrot und helle Nudeln", "Süßigkeiten und Gebäck"]
  };
  const LATE_MEALS = {
    title: "Große, kohlenhydratreiche Mahlzeiten nicht spät am Abend",
    text: "Vorläufige Studien deuten an, dass sehr späte, kohlenhydratreiche Mahlzeiten bei dieser Variante den Blutzucker stärker erhöhen. Die Hauptmahlzeit früher zu essen, schadet nicht.",
    more: [],
    less: ["große kohlenhydratreiche Mahlzeiten kurz vor dem Schlafen"]
  };
  const URATE = {
    title: "Harnsäure senken: weniger Bier, Zuckergetränke und Innereien",
    text: "Fruktose aus Getränken, Bier und purinreiche Lebensmittel erhöhen die Harnsäure. Milchprodukte, Gemüse und viel Wasser gelten als günstig.",
    more: ["Wasser (reichlich über den Tag)", "Milchprodukte", "Gemüse zu jeder Mahlzeit (halber Teller)", "Hülsenfrüchte (Linsen, Kichererbsen, Bohnen)"],
    less: ["Bier", "Zuckergetränke (Limonade, Cola, Fruchtsaft)", "Innereien, große Fleisch- und Meeresfrüchteportionen"]
  };
  const BITTER = {
    title: "Kohlgemüse milder zubereiten statt meiden",
    text: "Kohlgemüse schmeckt dir wahrscheinlich bitterer. Im Ofen rösten oder mit etwas Fett, Säure (Zitrone) oder Süße (Karotte, Apfel) kombinieren macht es milder.",
    more: ["Rosenkohl, Brokkoli, Grünkohl – geröstet oder mit Zitrone und Öl"],
    less: []
  };
  const MACULA = {
    title: "Für die Netzhaut: dunkelgrünes Blattgemüse und Fisch, nicht rauchen",
    text: "Lutein und Zeaxanthin aus dunkelgrünem Blattgemüse sowie Omega-3 aus Fisch sind in Studien mit einem geringeren Risiko für Makuladegeneration verbunden. Rauchen ist der wichtigste vermeidbare Faktor.",
    more: ["grünes Blattgemüse (Spinat, Feldsalat, Grünkohl, Mangold)", "Eier", "Mais, Paprika", "fetter Seefisch – Lachs, Hering, Makrele (1- bis 2-mal pro Woche)"],
    less: []
  };
  const HEART_9P21 = {
    title: "Täglich rohes Gemüse und Obst",
    text: "In einer großen Studie war das zusätzliche Herzrisiko der 9p21-Variante bei Menschen mit viel rohem Gemüse und Obst deutlich kleiner.",
    more: ["rohes Gemüse (Salat, Paprika, Karotten, Tomaten) täglich", "frisches Obst täglich"],
    less: []
  };
  const VITAMIN_K = {
    conditional: true,
    title: "Bei Gerinnungshemmern: Vitamin-K-reiches Gemüse gleichmäßig essen",
    text: "Falls du Vitamin-K-Antagonisten (Warfarin, Phenprocoumon/Marcumar) einnimmst: Vitamin-K-reiche Lebensmittel nicht meiden, sondern gleichmäßig über die Woche essen – starke Schwankungen verändern die Gerinnungswerte, und deine Gerinnung reagiert wahrscheinlich empfindlicher.",
    more: [],
    less: []
  };
  const GRAPEFRUIT = {
    conditional: true,
    title: "Bei Statin-Einnahme keine Grapefruit",
    text: "Falls du Simvastatin oder Atorvastatin nimmst: auf Grapefruit und Grapefruitsaft verzichten – sie erhöhen die Statinspiegel zusätzlich zu deiner genetischen Neigung.",
    more: [],
    less: ["Grapefruit, Pomelo und deren Säfte (bei Statin-Einnahme)"]
  };
  const APOE4 = {
    title: "Mediterran essen und gesättigte Fette deutlich reduzieren",
    text: "Bei ε4 reagiert das LDL-Cholesterin stärker auf gesättigte Fette. Eine mediterrane Ernährungsweise (MIND-Kost) ist zudem in Beobachtungsstudien mit besserer Gehirngesundheit verbunden. Alkohol möglichst meiden.",
    more: ["Raps-, Lein- und Olivenöl, Walnüsse", "grünes Blattgemüse (Spinat, Feldsalat, Grünkohl, Mangold)", "Beeren", "fetter Seefisch – Lachs, Hering, Makrele (1- bis 2-mal pro Woche)", "Hülsenfrüchte (Linsen, Kichererbsen, Bohnen)"],
    less: ["Butter, Sahne, Wurst, fettes Fleisch", "Kokos- und Palmfett", "Alkohol"]
  };

  const LIVER = {
    title: "Leberfett vermeiden: Zucker, Alkohol und Bauchfett reduzieren",
    text: "Bei dieser Variante reagiert die Leber besonders stark auf Fruktose aus Getränken und Süßem, auf Alkohol und auf Bauchfett. Schon eine moderate Gewichtsabnahme senkt das Leberfett deutlich.",
    more: ["Gemüse zu jeder Mahlzeit (halber Teller)", "Hülsenfrüchte (Linsen, Kichererbsen, Bohnen)", "Raps-, Lein- und Olivenöl, Walnüsse"],
    less: ["Zuckergetränke (Limonade, Cola, Fruchtsaft)", "Süßigkeiten und Gebäck", "Alkohol"]
  };
  const LDL = {
    title: "LDL senken: lösliche Ballaststoffe statt gesättigter Fette",
    text: "Hafer und Hülsenfrüchte enthalten lösliche Ballaststoffe, die LDL-Cholesterin messbar senken; gesättigte Fette erhöhen es.",
    more: ["Haferflocken, Vollkornbrot", "Hülsenfrüchte (Linsen, Kichererbsen, Bohnen)", "Raps-, Lein- und Olivenöl, Walnüsse"],
    less: ["Butter, Sahne, Wurst, fettes Fleisch"]
  };
  const SALT = {
    title: "Salz sparen, Kalium aus Gemüse erhöhen (Blutdruck)",
    text: "Das meiste Salz steckt in Brot, Wurst, Käse und Fertigprodukten. Kalium aus Gemüse, Obst und Hülsenfrüchten wirkt dem Blutdruckanstieg entgegen.",
    more: ["Gemüse zu jeder Mahlzeit (halber Teller)", "Hülsenfrüchte (Linsen, Kichererbsen, Bohnen)", "Kräuter und Gewürze statt Salz"],
    less: ["salzreiche Fertigprodukte", "Wurst, Schinken und salziger Käse"]
  };
  const SUN = {
    title: "Sonnenbrand vermeiden – Vitamin D dann über Ernährung und Messung absichern",
    text: "Deine Haut ist wahrscheinlich besonders sonnenempfindlich. Sonnenschutz hat Vorrang; wenn du dadurch selten ungeschützt in der Sonne bist, lohnen sich Vitamin-D-Quellen in der Ernährung und eine Messung im Winter.",
    more: ["fetter Seefisch – Lachs, Hering, Makrele (1- bis 2-mal pro Woche)", "Eier"],
    less: []
  };
  const COLON = {
    title: "Darmgesund essen: viele Ballaststoffe, wenig verarbeitetes Fleisch",
    text: "Ballaststoffe senken das Darmkrebsrisiko, verarbeitetes Fleisch erhöht es nachweislich. Bewegung und Vorsorge ab 50 sind die wirksamsten Maßnahmen.",
    more: ["Haferflocken, Vollkornbrot", "Hülsenfrüchte (Linsen, Kichererbsen, Bohnen)", "Gemüse zu jeder Mahlzeit (halber Teller)"],
    less: ["Wurst, Schinken und andere verarbeitete Fleischwaren", "rotes Fleisch in großen Mengen"]
  };
  const GILBERT = {
    title: "Lange Fastenphasen meiden (Gilbert-Syndrom)",
    text: "Beim Gilbert-Syndrom steigt das Bilirubin bei Fasten, Crash-Diäten, Infekten und Schlafmangel – die Augen können leicht gelblich werden. Das ist harmlos, lässt sich aber mit regelmäßigen Mahlzeiten vermeiden. Intervallfasten kann bei dir sichtbare Gelbfärbung auslösen.",
    more: ["regelmäßige Mahlzeiten"],
    less: ["langes Fasten und Crash-Diäten"]
  };

  const BREAST = {
    title: "Alkohol begrenzen – der am besten belegte Ernährungsfaktor für Brustkrebs",
    text: "Schon ein Glas Alkohol täglich erhöht das Brustkrebsrisiko messbar. Normalgewicht nach den Wechseljahren und regelmäßige Bewegung senken es.",
    more: ["Gemüse zu jeder Mahlzeit (halber Teller)", "Hülsenfrüchte (Linsen, Kichererbsen, Bohnen)"],
    less: ["Alkohol"]
  };
  const STOMACH = {
    title: "Wenig Gepökeltes, Geräuchertes und stark Gesalzenes (Magen)",
    text: "Stark gesalzene, gepökelte und geräucherte Lebensmittel sind mit einem höheren Magenkrebsrisiko verbunden; frisches Obst und Gemüse mit einem niedrigeren.",
    more: ["Gemüse zu jeder Mahlzeit (halber Teller)", "frisches Obst täglich"],
    less: ["Wurst, Schinken und andere verarbeitete Fleischwaren", "stark gesalzene, gepökelte und geräucherte Lebensmittel"]
  };

  const diet = {
    rs4988235: {
      theme: "Milch & Milchprodukte",
      lab: "H₂-Atemtest auf Laktoseintoleranz (nur bei Beschwerden)",
      tips: {
        GG: {
          title: "Milchprodukte nach Verträglichkeit wählen, Kalzium bewusst decken",
          text: "Wenn Milch Beschwerden macht: Hartkäse und Joghurt sind meist gut verträglich, laktosefreie Milch ist gleichwertig. Ohne Beschwerden gibt es keinen Grund zu verzichten.",
          more: ["Hartkäse (Bergkäse, Emmentaler, Parmesan)", "Joghurt, Kefir, laktosefreie Milch", "kalziumreiches Mineralwasser, Grünkohl, Brokkoli"],
          less: ["große Mengen Trinkmilch (nur bei Beschwerden)"]
        },
        AG: { title: "Milchprodukte als Kalzium- und Eiweißquelle nutzen", text: "Milchprodukte vertragen sich wahrscheinlich gut; die DGE empfiehlt etwa zwei Portionen täglich.", more: [], less: [] },
        AA: { title: "Milchprodukte als Kalzium- und Eiweißquelle nutzen", text: "Milchprodukte vertragen sich wahrscheinlich gut; die DGE empfiehlt etwa zwei Portionen täglich.", more: [], less: [] }
      }
    },
    rs762551: { theme: "Getränke: Kaffee & Alkohol", lab: null, tips: { AC: COFFEE_SLOW, CC: COFFEE_SLOW } },
    rs5751876: { theme: "Getränke: Kaffee & Alkohol", lab: null, tips: { TT: COFFEE_SLOW } },
    rs4410790: { theme: null, lab: null, tips: {} },
    rs2472297: { theme: null, lab: null, tips: {} },
    rs671: {
      theme: "Getränke: Kaffee & Alkohol",
      lab: null,
      tips: {
        AG: { title: "Alkohol möglichst ganz meiden", text: "Bei dir reichert sich das krebserregende Acetaldehyd stärker an, was mit einem deutlich erhöhten Risiko für Speiseröhrenkrebs verbunden ist.", more: ["alkoholfreies Bier, Schorlen, alkoholfreie Aperitifs"], less: ["Alkohol"] },
        AA: { title: "Alkohol ganz meiden", text: "Bei dir reichert sich das krebserregende Acetaldehyd sehr stark an.", more: ["alkoholfreies Bier, Schorlen, alkoholfreie Aperitifs"], less: ["Alkohol"] }
      }
    },
    rs1229984: { theme: null, lab: null, tips: {} },
    rs1801133: { theme: "Gemüse, Hülsenfrüchte & Geschmack", lab: "Folat, Vitamin B12 und Homocystein", tips: { AG: FOLATE, AA: FOLATE } },
    rs1801131: { theme: "Gemüse, Hülsenfrüchte & Geschmack", lab: null, tips: { GT: FOLATE, GG: FOLATE } },
    rs601338: { theme: null, lab: null, tips: {} },
    rs1801222: { theme: "Vitamine & Mineralstoffe", lab: "Vitamin B12 (am besten Holo-Transcobalamin)", tips: { AG: B12, AA: B12 } },
    rs7501331: { theme: "Gemüse, Hülsenfrüchte & Geschmack", lab: null, tips: { CT: VITAMIN_A, TT: VITAMIN_A } },
    rs855791: { theme: "Vitamine & Mineralstoffe", lab: "Ferritin und Blutbild", tips: { AG: IRON_LOW, AA: IRON_LOW } },
    rs1800562: {
      theme: "Vitamine & Mineralstoffe",
      lab: "Ferritin und Transferrinsättigung",
      tips: {
        AG: HFE_CARRIER,
        AA: {
          title: "Bis zur Abklärung: kein zusätzliches Eisen, kein Alkohol",
          text: "Bis die Eisenwerte ärztlich geklärt sind: keine Eisenpräparate, keine Vitamin-C-Präparate zu den Mahlzeiten (sie fördern die Eisenaufnahme) und Alkohol meiden. Eine strenge eisenarme Diät ist nicht nötig – eine bestätigte Eisenüberladung wird ärztlich behandelt.",
          more: [],
          less: ["Eisenpräparate und eisenangereicherte Produkte (ohne Befund)", "Vitamin-C-Präparate zu den Mahlzeiten", "Alkohol", "Leber und große Portionen rotes Fleisch"]
        }
      }
    },
    rs1799945: { theme: "Vitamine & Mineralstoffe", lab: "Ferritin und Transferrinsättigung", tips: { GG: HFE_CARRIER } },
    rs2282679: { theme: "Vitamine & Mineralstoffe", lab: "25(OH)D (Vitamin D), am besten im Spätwinter", tips: { GT: VITAMIN_D, GG: VITAMIN_D } },
    rs10741657: { theme: "Vitamine & Mineralstoffe", lab: "25(OH)D (Vitamin D), am besten im Spätwinter", tips: { AG: VITAMIN_D, GG: VITAMIN_D } },
    rs12785878: { theme: "Vitamine & Mineralstoffe", lab: "25(OH)D (Vitamin D), am besten im Spätwinter", tips: { GT: VITAMIN_D, GG: VITAMIN_D } },
    rs1801725: { theme: null, lab: null, tips: {} },
    rs4072037: { theme: null, lab: null, tips: {} },
    rs174547: { theme: "Fette & Öle", lab: null, tips: { CT: OMEGA3, CC: OMEGA3 } },
    rs1260326: { theme: "Zucker, Getreide & Kohlenhydrate", lab: "Lipidprofil mit Triglyceriden", tips: { CT: TRIGLYCERIDES, TT: TRIGLYCERIDES } },
    rs662799: { theme: "Zucker, Getreide & Kohlenhydrate", lab: "Lipidprofil mit Triglyceriden", tips: { AG: TRIGLYCERIDES, GG: TRIGLYCERIDES } },
    rs3764261: { theme: null, lab: null, tips: {} },
    rs11591147: { theme: null, lab: null, tips: {} },
    rs10455872: { theme: "Fette & Öle", lab: "Lipoprotein(a), einmalig", tips: { AG: LPA, GG: LPA } },
    rs7903146: { theme: "Zucker, Getreide & Kohlenhydrate", lab: "Nüchternblutzucker oder HbA1c", tips: { CT: DIABETES, TT: DIABETES } },
    rs10830963: { theme: "Zucker, Getreide & Kohlenhydrate", lab: "Nüchternblutzucker oder HbA1c", tips: { CG: LATE_MEALS, GG: LATE_MEALS } },
    rs13266634: { theme: "Zucker, Getreide & Kohlenhydrate", lab: null, tips: { CC: DIABETES } },
    rs9939609: { theme: "Sättigung & Körpergewicht", lab: null, tips: { AT: WEIGHT, AA: WEIGHT } },
    rs17782313: { theme: "Sättigung & Körpergewicht", lab: null, tips: { CT: WEIGHT, CC: WEIGHT } },
    rs2231142: { theme: "Fleisch, Fisch & Purine", lab: "Harnsäure", tips: { GT: URATE, TT: URATE } },
    rs16890979: { theme: "Fleisch, Fisch & Purine", lab: null, tips: { CC: URATE } },
    rs10246939: { theme: "Gemüse, Hülsenfrüchte & Geschmack", lab: null, tips: { CC: BITTER } },
    rs72921001: {
      theme: "Gemüse, Hülsenfrüchte & Geschmack",
      lab: null,
      tips: { CC: { title: "Koriander bei Bedarf ersetzen", text: "Falls Koriander für dich seifig schmeckt, sind andere frische Kräuter gute Alternativen.", more: ["Petersilie, Thai-Basilikum, Minze statt Koriander"], less: [] } }
    },
    rs2187668: { theme: "Gluten", lab: "Zöliakie-Antikörper (nur bei Beschwerden)", tips: { CT: CELIAC, TT: CELIAC } },
    rs7454108: { theme: "Gluten", lab: "Zöliakie-Antikörper (nur bei Beschwerden)", tips: { CT: CELIAC, CC: CELIAC } },

    // ---------- Regelsatz 3 ----------
    rs6025: { theme: null, lab: "Faktor-V-Leiden im Gerinnungslabor bestätigen (vor Pille, Hormontherapie, OPs)", tips: {} },
    rs1799963: { theme: null, lab: "Prothrombin-Mutation im Gerinnungslabor bestätigen (vor Pille, Hormontherapie, OPs)", tips: {} },
    rs28929474: {
      theme: "Getränke: Kaffee & Alkohol",
      lab: "Alpha-1-Antitrypsin im Blut",
      tips: {
        CT: { title: "Leber schonen: Alkohol deutlich begrenzen", text: "Bei Z-Trägern schadet Alkohol der Leber stärker; auch Übergewicht und Fettleber verstärken den Schaden.", more: [], less: ["Alkohol"] },
        TT: { title: "Leber schonen: Alkohol meiden", text: "Bei PiZZ ist die Leber besonders gefährdet; Alkohol und Übergewicht verstärken den Schaden.", more: [], less: ["Alkohol"] }
      }
    },
    rs16969968: { theme: null, lab: null, tips: {} },
    rs10757274: { theme: "Gemüse, Hülsenfrüchte & Geschmack", lab: "Blutdruck und Lipidprofil", tips: { AG: HEART_9P21, GG: HEART_9P21 } },
    rs2200733: {
      theme: "Getränke: Kaffee & Alkohol",
      lab: "Puls/EKG bei Herzstolpern",
      tips: {
        CT: { title: "Alkohol begrenzen (Vorhofflimmern)", text: "Alkohol ist ein gut belegter Auslöser von Vorhofflimmern; schon regelmäßige kleine Mengen erhöhen das Risiko.", more: [], less: ["Alkohol"] },
        TT: { title: "Alkohol begrenzen (Vorhofflimmern)", text: "Alkohol ist ein gut belegter Auslöser von Vorhofflimmern; schon regelmäßige kleine Mengen erhöhen das Risiko.", more: [], less: ["Alkohol"] }
      }
    },
    rs1061170: { theme: "Gemüse, Hülsenfrüchte & Geschmack", lab: "Augenärztliche Makula-Kontrolle ab etwa 50", tips: { CT: MACULA, CC: MACULA } },
    rs10490924: { theme: "Gemüse, Hülsenfrüchte & Geschmack", lab: "Augenärztliche Makula-Kontrolle ab etwa 50", tips: { GT: MACULA, TT: MACULA } },
    rs4244285: { theme: null, lab: "Pharmakogenetischen Befund im Medikationsplan vermerken", tips: {} },
    rs12248560: { theme: null, lab: "Pharmakogenetischen Befund im Medikationsplan vermerken", tips: {} },
    rs1799853: { theme: "Medikamente & Ernährung", lab: "Pharmakogenetischen Befund im Medikationsplan vermerken", tips: { CT: VITAMIN_K, TT: VITAMIN_K } },
    rs1057910: { theme: "Medikamente & Ernährung", lab: "Pharmakogenetischen Befund im Medikationsplan vermerken", tips: { AC: VITAMIN_K, CC: VITAMIN_K } },
    rs9923231: { theme: "Medikamente & Ernährung", lab: "Pharmakogenetischen Befund im Medikationsplan vermerken", tips: { CT: VITAMIN_K, TT: VITAMIN_K } },
    rs4149056: { theme: "Medikamente & Ernährung", lab: "Pharmakogenetischen Befund im Medikationsplan vermerken", tips: { CT: GRAPEFRUIT, CC: GRAPEFRUIT } },
    rs3918290: { theme: null, lab: "DPYD-Befund vor jeder Chemotherapie mit 5-FU/Capecitabin bestätigen lassen", tips: {} },
    rs1815739: { theme: null, lab: null, tips: {} },

    // ---------- Regelsatz 4 ----------
    rs738409: { theme: "Zucker, Getreide & Kohlenhydrate", lab: "Leberwerte (GPT/ALT), ggf. Ultraschall", tips: { CG: LIVER, GG: LIVER } },
    rs58542926: { theme: "Zucker, Getreide & Kohlenhydrate", lab: "Leberwerte (GPT/ALT), ggf. Ultraschall", tips: { CT: LIVER, TT: LIVER } },
    rs887829: { theme: "Mahlzeitenrhythmus", lab: "Bilirubin (erklärt erhöhte Werte)", tips: { TT: GILBERT } },
    rs646776: { theme: "Fette & Öle", lab: "Lipidprofil (LDL-Cholesterin)", tips: { TT: LDL } },
    rs6511720: { theme: null, lab: null, tips: {} },
    rs10811661: { theme: "Zucker, Getreide & Kohlenhydrate", lab: "Nüchternblutzucker oder HbA1c", tips: { TT: DIABETES } },
    rs5219: { theme: "Zucker, Getreide & Kohlenhydrate", lab: "Nüchternblutzucker oder HbA1c", tips: { CT: DIABETES, TT: DIABETES } },
    rs4402960: { theme: "Zucker, Getreide & Kohlenhydrate", lab: "Nüchternblutzucker oder HbA1c", tips: { GT: DIABETES, TT: DIABETES } },
    rs17367504: { theme: "Fleisch, Fisch & Purine", lab: "Blutdruck regelmäßig messen", tips: { AA: SALT } },
    rs1805007: { theme: "Vitamine & Mineralstoffe", lab: "Hautkrebs-Screening (ab 35 alle zwei Jahre)", tips: { CT: SUN, TT: SUN } },
    rs1805008: { theme: "Vitamine & Mineralstoffe", lab: "Hautkrebs-Screening (ab 35 alle zwei Jahre)", tips: { CT: SUN, TT: SUN } },
    rs12203592: { theme: "Vitamine & Mineralstoffe", lab: "Hautkrebs-Screening (ab 35 alle zwei Jahre)", tips: { CT: SUN, TT: SUN } },
    rs2476601: { theme: null, lab: "Bei Gelenk- oder Schilddrüsenbeschwerden früh abklären (z. B. TSH)", tips: {} },
    rs2066844: { theme: null, lab: "Bei anhaltenden Darmbeschwerden gastroenterologisch abklären", tips: {} },
    rs11209026: { theme: null, lab: null, tips: {} },
    rs4349859: { theme: null, lab: "Bei entzündlichen Rückenschmerzen rheumatologisch abklären (HLA-B27 bestätigen)", tips: {} },
    rs3135388: { theme: "Vitamine & Mineralstoffe", lab: "25(OH)D (Vitamin D), am besten im Spätwinter", tips: { AG: VITAMIN_D, AA: VITAMIN_D } },
    rs6983267: { theme: "Fleisch, Fisch & Purine", lab: "Darmkrebsvorsorge ab 50 (Stuhltest oder Darmspiegelung)", tips: { GG: COLON } },
    rs1142345: { theme: null, lab: "Pharmakogenetischen Befund im Medikationsplan vermerken", tips: {} },

    // ---------- Regelsatz 5: Krebsvorsorge ----------
    rs2981582: { theme: "Getränke: Kaffee & Alkohol", lab: "Brustkrebs-Früherkennung (Tastuntersuchung ab 30, Mammographie 50–75)", tips: { AA: BREAST } },
    rs3803662: { theme: "Getränke: Kaffee & Alkohol", lab: "Brustkrebs-Früherkennung (Tastuntersuchung ab 30, Mammographie 50–75)", tips: { AA: BREAST } },
    rs889312: { theme: "Getränke: Kaffee & Alkohol", lab: "Brustkrebs-Früherkennung (Tastuntersuchung ab 30, Mammographie 50–75)", tips: { CC: BREAST } },
    rs13387042: { theme: "Getränke: Kaffee & Alkohol", lab: "Brustkrebs-Früherkennung (Tastuntersuchung ab 30, Mammographie 50–75)", tips: { AA: BREAST } },
    rs1447295: { theme: null, lab: "Prostata-Früherkennung ab 45 ärztlich besprechen (nur Männer)", tips: {} },
    rs4430796: { theme: null, lab: "Prostata-Früherkennung ab 45 ärztlich besprechen (nur Männer)", tips: {} },
    rs10993994: { theme: null, lab: "Prostata-Früherkennung ab 45 ärztlich besprechen (nur Männer)", tips: {} },
    rs1859962: { theme: null, lab: "Prostata-Früherkennung ab 45 ärztlich besprechen (nur Männer)", tips: {} },
    rs4939827: { theme: "Fleisch, Fisch & Purine", lab: "Darmkrebsvorsorge ab 50 (Stuhltest oder Darmspiegelung)", tips: { TT: COLON } },
    rs3802842: { theme: "Fleisch, Fisch & Purine", lab: "Darmkrebsvorsorge ab 50 (Stuhltest oder Darmspiegelung)", tips: { CC: COLON } },
    rs2736100: { theme: null, lab: null, tips: {} },
    rs7023329: { theme: null, lab: "Hautkrebs-Screening (ab 35 alle zwei Jahre)", tips: {} },
    rs1126809: { theme: "Vitamine & Mineralstoffe", lab: "Hautkrebs-Screening (ab 35 alle zwei Jahre)", tips: { AG: SUN, AA: SUN } },
    rs965513: { theme: null, lab: null, tips: {} },
    rs505922: { theme: null, lab: null, tips: {} },
    rs2294008: { theme: "Fleisch, Fisch & Purine", lab: "Bei anhaltenden Magenbeschwerden auf Helicobacter pylori testen", tips: { TT: STOMACH } },
    rs1495741: { theme: null, lab: null, tips: {} },
    rs995030: { theme: null, lab: null, tips: {} },
    rs2395029: { theme: null, lab: "Pharmakogenetischen Befund im Medikationsplan vermerken", tips: {} },
    APOE: {
      theme: "Fette & Öle",
      lab: "Lipidprofil (LDL-Cholesterin)",
      tips: {
        "ε3/ε4": APOE4,
        "ε4/ε4": APOE4,
        "ε2/ε4": APOE4,
        "ε2/ε2": { title: "Zucker und Alkohol begrenzen (Blutfette bei ε2/ε2)", text: "Bei ε2/ε2 können Triglyceride und Cholesterin stärker auf Zucker, Alkohol und Übergewicht reagieren.", more: [], less: ["Zuckergetränke (Limonade, Cola, Fruchtsaft)", "Süßigkeiten und Gebäck", "Alkohol"] }
      }
    }
  };

  for (const id of ["rs6693447","rs13028225","rs33972313","rs10051765","rs7740812","rs117885456","rs2559850","rs10136000","rs9895661","rs2336573","rs1131603","rs17216707","rs10745742","rs8177240","rs7385804","rs448378","rs13146355","rs11144134","rs3925584","rs7965584","rs1532423","rs2120019","rs7700970"]) diet[id] = {theme:null, tips:{}};
  for (const id of ["rs13326165","rs6805251","rs10019888","rs2602836","rs702485","rs4142995","rs4917014","rs17173637","rs970548","rs11246602","rs12801636","rs499974","rs4983559","rs17695224","rs267733","rs2710642","rs2030746","rs1250229","rs7640978","rs4530754","rs10102164","rs1801689","rs364585","rs2328223","rs5763662","rs12145743","rs4650994","rs1047891","rs2606736","rs2290547","rs2013208","rs3822072","rs560887","rs552976","rs1387153","rs6975024","rs2191349","rs4502156","rs629301","rs1367117","rs2479409","rs4299376"]) diet[id]={theme:null,tips:{}};
  const api = { THEMES, BASELINE, diet };
  root.NUTRIGEN_DIET = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
