(function (root) {
  "use strict";

  const rules = [
    {
      rsid: "rs4988235",
      alleles: ["G", "A"],
      gene: "MCM6 / LCT",
      topic: "Laktoseverdauung",
      category: "Verdauung",
      evidence: "hoch",
      scope: "Die Zuordnung ist vor allem für Menschen mit europäischer Abstammung gut belegt; andere Populationen können andere Laktasepersistenz-Varianten tragen.",
      outcomes: {
        GG: ["Hinweis auf Laktase-Nichtpersistenz", "Milchzucker kann im Erwachsenenalter schlechter verdaut werden. Der Genotyp allein beweist keine Laktoseintoleranz; Beschwerden und gegebenenfalls ein H₂-Atemtest sind entscheidend.", "auffaellig"],
        AG: ["Hinweis auf Laktasepersistenz", "Eine anhaltende Laktaseaktivität ist wahrscheinlich. Beschwerden nach Milchprodukten können trotzdem andere Ursachen haben.", "neutral"],
        AA: ["Hinweis auf Laktasepersistenz", "Eine anhaltende Laktaseaktivität ist wahrscheinlich. Beschwerden nach Milchprodukten können trotzdem andere Ursachen haben.", "neutral"]
      },
      action: "Ernährung nicht allein aufgrund des Genotyps einschränken. Bei Beschwerden Verträglichkeit praktisch prüfen und medizinisch abklären.",
      sources: [
        ["PubMed: Lactase persistence und rs4988235", "https://pubmed.ncbi.nlm.nih.gov/37354976/"],
        ["PubMed: populationsabhängige Laktasepersistenz", "https://pubmed.ncbi.nlm.nih.gov/23993196/"]
      ]
    },
    {
      rsid: "rs762551",
      alleles: ["C", "A"],
      gene: "CYP1A2",
      topic: "Koffeinabbau",
      category: "Genussmittel",
      evidence: "moderat",
      scope: "Rauchen, Medikamente, Schwangerschaft, Leberfunktion und Gewöhnung beeinflussen CYP1A2 oft stärker als diese einzelne Variante.",
      outcomes: {
        AA: ["Tendenziell schnellerer Koffeinabbau", "Im Mittel wird Koffein eher schneller abgebaut. Daraus lässt sich keine sichere individuelle Verträglichkeitsgrenze ableiten.", "neutral"],
        AC: ["Tendenziell langsamerer Koffeinabbau", "Koffein kann im Mittel länger wirken. Die tatsächliche Reaktion bleibt individuell.", "hinweis"],
        CC: ["Tendenziell langsamerer Koffeinabbau", "Koffein kann im Mittel länger wirken. Die tatsächliche Reaktion bleibt individuell.", "hinweis"]
      },
      action: "Schlaf, Herzklopfen und Unruhe sind aussagekräftiger als der Genotyp. Koffeinmenge daran ausrichten.",
      sources: [["PubMed: CYP1A2, Kaffee und kardiovaskuläre Reaktion", "https://pubmed.ncbi.nlm.nih.gov/16522833/"]]
    },
    {
      rsid: "rs1801133",
      alleles: ["G", "A"],
      gene: "MTHFR",
      topic: "Folat-/Homocystein-Stoffwechsel",
      category: "Mikronährstoffe",
      evidence: "hoch für Biomarker, niedrig für personalisierte Ernährung",
      scope: "Die Variante beeinflusst Biomarker, erlaubt aber keine Diagnose und begründet keine Hochdosis-Supplementierung.",
      outcomes: {
        GG: ["Keine 677T-Kopie erkannt", "Für diese häufige MTHFR-Variante ergibt sich kein Hinweis auf die typische Aktivitätsminderung.", "neutral"],
        AG: ["Eine 677T-Kopie erkannt", "Die MTHFR-Aktivität kann im Mittel vermindert sein; der Effekt hängt unter anderem von Folatstatus und Lebensstil ab.", "hinweis"],
        AA: ["Zwei 677T-Kopien erkannt", "Die MTHFR-Aktivität kann stärker vermindert und Homocystein bei niedrigem Folatstatus erhöht sein.", "auffaellig"]
      },
      action: "Ausgewogene Folatzufuhr sicherstellen. Vor Supplementen oder medizinischen Schlüssen Folat, Vitamin B12 und Homocystein ärztlich messen lassen.",
      sources: [
        ["PubMed: systematische Auswertung zu rs1801133", "https://pubmed.ncbi.nlm.nih.gov/29722849/"],
        ["PubMed: Folat-Biomarker und MTHFR", "https://pubmed.ncbi.nlm.nih.gov/30339177/"]
      ]
    },
    {
      rsid: "rs671",
      alleles: ["G", "A"],
      gene: "ALDH2",
      topic: "Alkohol-/Acetaldehydabbau",
      category: "Genussmittel",
      evidence: "hoch",
      scope: "Die inaktive Variante ist besonders in ostasiatischen Populationen verbreitet. Alkohol ist unabhängig vom Genotyp gesundheitlich riskant.",
      outcomes: {
        GG: ["Keine ALDH2*2-Kopie erkannt", "Für diese Variante ergibt sich kein Hinweis auf die typische starke Einschränkung des Acetaldehydabbaus.", "neutral"],
        AG: ["Eine ALDH2*2-Kopie erkannt", "Der Acetaldehydabbau ist wahrscheinlich deutlich vermindert; Flush, Herzklopfen und erhöhte Acetaldehydbelastung sind möglich.", "klinisch"],
        AA: ["Zwei ALDH2*2-Kopien erkannt", "Der Acetaldehydabbau ist wahrscheinlich sehr stark vermindert.", "klinisch"]
      },
      action: "Alkohol vermeiden. Flush nicht mit Medikamenten unterdrücken. Medizinische Fragen mit einer qualifizierten Fachperson besprechen.",
      sources: [["PubMed: rs671 und Acetaldehyd nach Alkohol", "https://pubmed.ncbi.nlm.nih.gov/39075523/"]]
    },
    {
      rsid: "rs1229984",
      alleles: ["C", "T"],
      gene: "ADH1B",
      topic: "Alkoholabbau",
      category: "Genussmittel",
      evidence: "moderat",
      scope: "Diese Variante beeinflusst die Geschwindigkeit der Ethanoloxidation, ist aber kein Maß für eine sichere Alkoholmenge.",
      outcomes: {
        CC: ["Langsamere ADH1B-Variante", "Ethanol wird über ADH1B tendenziell langsamer zu Acetaldehyd umgesetzt.", "hinweis"],
        CT: ["Eine schnellere ADH1B-Variante", "Acetaldehyd kann nach Alkohol schneller entstehen; die Gesamtwirkung hängt besonders von ALDH2 ab.", "hinweis"],
        TT: ["Zwei schnellere ADH1B-Varianten", "Acetaldehyd kann nach Alkohol schneller entstehen; die Gesamtwirkung hängt besonders von ALDH2 ab.", "hinweis"]
      },
      action: "Nicht als Trinkempfehlung verwenden. Es gibt keine durch diesen Genotyp begründete sichere Alkoholmenge.",
      sources: [["PubMed-Suche: ADH1B rs1229984", "https://pubmed.ncbi.nlm.nih.gov/?term=rs1229984+ADH1B"]]
    },
    {
      rsid: "rs2282679",
      alleles: ["T", "G"],
      gene: "GC",
      topic: "Vitamin-D-Status",
      category: "Mikronährstoffe",
      evidence: "moderat",
      scope: "Sonne, Jahreszeit, Hauttyp, BMI und Zufuhr sind wichtige Einflussfaktoren. Der Genotyp ersetzt keine Blutmessung.",
      outcomes: {
        TT: ["Keine G-Kopie erkannt", "Für diese Variante ergibt sich kein Hinweis auf die damit assoziierte Tendenz zu niedrigeren 25(OH)D-Werten.", "neutral"],
        GT: ["Eine G-Kopie erkannt", "In populationsbasierten Studien war das G-Allel im Mittel mit niedrigeren 25(OH)D-Werten verbunden.", "hinweis"],
        GG: ["Zwei G-Kopien erkannt", "In populationsbasierten Studien war das G-Allel im Mittel mit niedrigeren 25(OH)D-Werten verbunden.", "auffaellig"]
      },
      action: "Bei begründetem Verdacht 25(OH)D messen lassen; Supplement-Dosis nicht aus dem Genotyp ableiten.",
      sources: [
        ["PubMed: GWAS zu zirkulierendem Vitamin D", "https://pubmed.ncbi.nlm.nih.gov/20418485/"],
        ["PubMed: genetische Faktoren und Supplementantwort", "https://pubmed.ncbi.nlm.nih.gov/32289634/"]
      ]
    },
    {
      rsid: "rs174547",
      alleles: ["T", "C"],
      gene: "FADS1",
      topic: "Mehrfach ungesättigte Fettsäuren",
      category: "Makronährstoffe",
      evidence: "moderat für Biomarker, niedrig für Ernährungsempfehlungen",
      scope: "Die Variante ist mit Fettsäureprofilen assoziiert. Daraus folgt keine validierte individuelle Omega-3-Dosierung.",
      outcomes: {
        TT: ["Häufige FADS1-Ausprägung", "Für diese Variante ergibt sich kein Hinweis auf die mit dem C-Allel assoziierte niedrigere Desaturaseaktivität.", "neutral"],
        CT: ["Eine C-Kopie erkannt", "Das C-Allel ist im Mittel mit niedrigerer FADS1-Aktivität und veränderten langkettigen Fettsäureprofilen assoziiert.", "hinweis"],
        CC: ["Zwei C-Kopien erkannt", "Das C-Allel ist im Mittel mit niedrigerer FADS1-Aktivität und veränderten langkettigen Fettsäureprofilen assoziiert.", "hinweis"]
      },
      action: "Allgemeine Empfehlungen für eine ausgewogene Fettzufuhr gelten weiter. Laborwerte und Ernährungsanamnese sind aussagekräftiger.",
      sources: [["PubMed: rs174547 und Fettsäureprofile", "https://pubmed.ncbi.nlm.nih.gov/28359317/"]]
    },
    {
      rsid: "rs9939609",
      alleles: ["T", "A"],
      gene: "FTO",
      topic: "Körpergewicht-Assoziation",
      category: "Energiehaushalt",
      evidence: "moderat für Populationen, niedrig individuell",
      scope: "Der mittlere Effekt ist klein und nicht deterministisch. Ernährung, Bewegung, Schlaf, Medikamente und soziale Faktoren sind wesentlich wichtiger.",
      outcomes: {
        TT: ["Keine A-Risiko-Kopie erkannt", "Für diese einzelne FTO-Variante wurde keine erhöhte populationsbasierte Gewichtstendenz erkannt.", "neutral"],
        AT: ["Eine A-Kopie erkannt", "Das A-Allel ist in Populationen mit einer kleinen mittleren Erhöhung des BMI assoziiert; es sagt das persönliche Gewicht nicht voraus.", "hinweis"],
        AA: ["Zwei A-Kopien erkannt", "Das A-Allel ist in Populationen mit einer kleinen mittleren Erhöhung des BMI assoziiert; es sagt das persönliche Gewicht nicht voraus.", "hinweis"]
      },
      action: "Keine spezielle Diät aus diesem Befund ableiten. Nachhaltige Gewohnheiten und individuelle klinische Faktoren priorisieren.",
      sources: [["PubMed-Suche: FTO rs9939609", "https://pubmed.ncbi.nlm.nih.gov/?term=rs9939609+FTO+BMI"]]
    },
    {
      rsid: "rs1800562",
      alleles: ["G", "A"],
      gene: "HFE",
      topic: "Eisenstoffwechsel (C282Y)",
      category: "Klinischer Hinweis",
      evidence: "hoch für Variantenstatus; variable Penetranz",
      scope: "Ein Rohdaten-Treffer ist nicht diagnostisch. Die Erkrankungswahrscheinlichkeit ist selbst bei zwei Kopien nicht 100 Prozent.",
      outcomes: {
        GG: ["Keine C282Y-Kopie erkannt", "Für C282Y wurde keine Variante erkannt. Andere Ursachen und Varianten des Eisenstoffwechsels werden dadurch nicht ausgeschlossen.", "neutral"],
        AG: ["Eine C282Y-Kopie erkannt", "Möglicher Trägerstatus. Ein einzelner Rohdaten-Treffer sollte vor medizinischen Entscheidungen bestätigt werden.", "klinisch"],
        AA: ["Zwei C282Y-Kopien erkannt", "Potentiell klinisch relevanter Befund mit erhöhtem Risiko für HFE-assoziierte Eisenüberladung; die Penetranz ist variabel.", "klinisch"]
      },
      action: "Keine Eisenpräparate aufgrund dieses Berichts beginnen oder absetzen. Befund klinisch bestätigen und Ferritin sowie Transferrinsättigung ärztlich beurteilen lassen.",
      sources: [["GeneReviews: HFE-assoziierte Hämochromatose", "https://www.ncbi.nlm.nih.gov/books/NBK1440/"]]
    },
    {
      rsid: "rs1799945",
      alleles: ["C", "G"],
      gene: "HFE",
      topic: "Eisenstoffwechsel (H63D)",
      category: "Klinischer Hinweis",
      evidence: "hoch für Variantenstatus; meist geringe alleinige Penetranz",
      scope: "H63D allein verursacht meist keine klinisch relevante Eisenüberladung; Kombinationen mit anderen HFE-Varianten können bedeutsamer sein.",
      outcomes: {
        CC: ["Keine H63D-Kopie erkannt", "Für H63D wurde keine Variante erkannt.", "neutral"],
        CG: ["Eine H63D-Kopie erkannt", "Häufiger Trägerbefund, der allein meist keine Erkrankung bedeutet.", "hinweis"],
        GG: ["Zwei H63D-Kopien erkannt", "Zwei Kopien sind vorhanden; die klinische Bedeutung ist meist begrenzt und hängt von Laborwerten sowie weiteren Varianten ab.", "klinisch"]
      },
      action: "Nicht isoliert interpretieren. Bei auffälligen Eisenwerten oder Familienanamnese ärztlich bestätigen und einordnen lassen.",
      sources: [["GeneReviews: HFE-assoziierte Hämochromatose", "https://www.ncbi.nlm.nih.gov/books/NBK1440/"]]
    },

    // ---------- Regelsatz 2: Mikronährstoffe ----------
    {
      rsid: "rs1801131",
      alleles: ["T", "G"],
      gene: "MTHFR",
      topic: "Folat-Stoffwechsel (A1298C)",
      category: "Mikronährstoffe",
      evidence: "moderat für Biomarker, niedrig für personalisierte Ernährung",
      scope: "Der Effekt ist deutlich schwächer als bei C677T (rs1801133). Die Kombination beider Varianten wird in diesem Bericht nicht gesondert bewertet.",
      outcomes: {
        TT: ["Keine 1298C-Kopie erkannt", "Für diese zweite häufige MTHFR-Variante ergibt sich kein Hinweis auf eine Aktivitätsminderung.", "neutral"],
        GT: ["Eine 1298C-Kopie erkannt", "Allein hat diese Variante im Mittel nur einen geringen Effekt. Bedeutsamer kann sie zusammen mit einer 677T-Kopie sein.", "hinweis"],
        GG: ["Zwei 1298C-Kopien erkannt", "Die MTHFR-Aktivität kann leicht vermindert sein; Homocystein ist meist nur bei niedrigem Folatstatus betroffen.", "hinweis"]
      },
      action: "Ausgewogene Folatzufuhr sicherstellen. Vor Supplementen Folat, Vitamin B12 und Homocystein ärztlich messen lassen.",
      sources: [["PubMed-Suche: MTHFR rs1801131 Homocystein", "https://pubmed.ncbi.nlm.nih.gov/?term=rs1801131+MTHFR+homocysteine"]]
    },
    {
      rsid: "rs601338",
      alleles: ["G", "A"],
      gene: "FUT2",
      topic: "Vitamin-B12-Spiegel / Sekretorstatus",
      category: "Mikronährstoffe",
      evidence: "hoch für Biomarker",
      scope: "Die Variante wirkt vor allem auf Messwerte im Blut. Vegane Ernährung, Alter, Medikamente wie Metformin oder Säureblocker und Magen-Darm-Erkrankungen sind für die B12-Versorgung entscheidender.",
      outcomes: {
        GG: ["Sekretor (keine W143X-Kopie)", "Häufige Ausprägung. Für diese Variante ergibt sich kein Hinweis auf die bei Nicht-Sekretoren beobachteten höheren B12-Blutwerte.", "neutral"],
        AG: ["Sekretor, eine W143X-Kopie", "Funktionell meist Sekretor. Die B12-Blutwerte liegen im Mittel zwischen beiden homozygoten Gruppen.", "neutral"],
        AA: ["Wahrscheinlich Nicht-Sekretor", "Nicht-Sekretoren haben in Studien im Mittel etwas höhere Vitamin-B12-Werte im Blut. Das sagt wenig über die Versorgung im Gewebe aus.", "hinweis"]
      },
      action: "B12-Versorgung bei Risikofaktoren über Laborwerte (z. B. Holo-Transcobalamin, Methylmalonsäure) beurteilen lassen; Supplementierung nicht am Genotyp ausrichten.",
      sources: [["PubMed-Suche: FUT2 rs601338 Vitamin B12", "https://pubmed.ncbi.nlm.nih.gov/?term=FUT2+rs601338+vitamin+B12"]]
    },
    {
      rsid: "rs1801222",
      alleles: ["A", "G"],
      gene: "CUBN",
      topic: "Vitamin-B12-Aufnahme (Cubilin)",
      category: "Mikronährstoffe",
      evidence: "moderat",
      scope: "Cubilin ist Teil des B12-Aufnahmerezeptors im Dünndarm. Der Effekt der häufigen Variante auf die Blutwerte ist klein.",
      outcomes: {
        GG: ["Keine A-Kopie erkannt", "Für diese CUBN-Variante ergibt sich kein Hinweis auf die mit dem A-Allel verbundene Tendenz zu niedrigeren B12-Werten.", "neutral"],
        AG: ["Eine A-Kopie erkannt", "Das A-Allel ist in großen Studien im Mittel mit etwas niedrigeren Vitamin-B12-Werten verbunden.", "hinweis"],
        AA: ["Zwei A-Kopien erkannt", "Das A-Allel ist in großen Studien im Mittel mit etwas niedrigeren Vitamin-B12-Werten verbunden.", "hinweis"]
      },
      action: "Bei veganer Ernährung, höherem Alter oder Beschwerden B12-Status messen lassen. Der Genotyp allein begründet keine Supplementierung.",
      sources: [["PubMed: GWAS zu Vitamin-B12-Spiegeln (PMID 23754956)", "https://pubmed.ncbi.nlm.nih.gov/23754956/"]]
    },
    {
      rsid: "rs7501331",
      alleles: ["C", "T"],
      gene: "BCO1",
      topic: "Umwandlung von Beta-Carotin zu Vitamin A",
      category: "Mikronährstoffe",
      evidence: "niedrig bis moderat (kleine Studien)",
      scope: "Bei gemischter Kost wird Vitamin A großteils direkt als Retinol aufgenommen; die Variante ist eher bei rein pflanzlicher Ernährung von Interesse. Die zweite bekannte BCO1-Variante (R267S, rs12934922) wird wegen strangsymmetrischer Allele nicht ausgewertet.",
      outcomes: {
        CC: ["Häufige BCO1-Ausprägung", "Für diese Variante ergibt sich kein Hinweis auf eine verminderte Umwandlung von Beta-Carotin.", "neutral"],
        CT: ["Eine 379V-Kopie erkannt", "In kleinen Studien war das T-Allel mit einer verminderten Umwandlung von Beta-Carotin in Vitamin A verbunden.", "hinweis"],
        TT: ["Zwei 379V-Kopien erkannt", "In kleinen Studien war das T-Allel mit einer verminderten Umwandlung von Beta-Carotin in Vitamin A verbunden.", "hinweis"]
      },
      action: "Bei veganer Ernährung auf vielfältige Carotinoidquellen achten und den Vitamin-A-Status bei Bedarf ärztlich prüfen lassen. Keine hochdosierten Vitamin-A-Präparate ohne Anlass.",
      sources: [["PubMed-Suche: BCO1 rs7501331 Beta-Carotin", "https://pubmed.ncbi.nlm.nih.gov/?term=BCMO1+rs7501331+beta-carotene"]]
    },
    {
      rsid: "rs855791",
      alleles: ["A", "G"],
      gene: "TMPRSS6",
      topic: "Eisen- und Hämoglobinwerte",
      category: "Mikronährstoffe",
      evidence: "hoch für Biomarker, niedrig individuell",
      scope: "TMPRSS6 reguliert das Eisenhormon Hepcidin. Der Effekt auf die Blutwerte ist klein gegenüber Ernährung, Blutverlust (z. B. Menstruation) und Entzündungen.",
      outcomes: {
        GG: ["Keine A-Kopie erkannt", "Für diese Variante ergibt sich kein Hinweis auf die mit dem A-Allel verbundenen niedrigeren Eisen- und Hämoglobinwerte.", "neutral"],
        AG: ["Eine A-Kopie erkannt", "Das A-Allel ist in großen Studien im Mittel mit etwas niedrigeren Eisen-, Transferrinsättigungs- und Hämoglobinwerten verbunden.", "hinweis"],
        AA: ["Zwei A-Kopien erkannt", "Das A-Allel ist in großen Studien im Mittel mit etwas niedrigeren Eisen-, Transferrinsättigungs- und Hämoglobinwerten verbunden.", "hinweis"]
      },
      action: "Bei Müdigkeit, starker Menstruation oder pflanzlicher Kost Ferritin und Blutbild messen lassen. Eisen nicht ohne Befund einnehmen – vor allem nicht bei gleichzeitigen HFE-Varianten.",
      sources: [["PubMed: GWAS zu Blutbildwerten (PMID 32888494)", "https://pubmed.ncbi.nlm.nih.gov/32888494/"]]
    },
    {
      rsid: "rs10741657",
      alleles: ["G", "A"],
      gene: "CYP2R1",
      topic: "Vitamin-D-Status (25-Hydroxylase)",
      category: "Mikronährstoffe",
      evidence: "moderat",
      scope: "CYP2R1 wandelt Vitamin D in der Leber in 25(OH)D um. Sonne, Jahreszeit, Hauttyp, BMI und Zufuhr beeinflussen den Spiegel stärker.",
      outcomes: {
        AA: ["Keine G-Kopie erkannt", "Für diese CYP2R1-Variante ergibt sich kein Hinweis auf die mit dem G-Allel verbundenen niedrigeren 25(OH)D-Werte.", "neutral"],
        AG: ["Eine G-Kopie erkannt", "In großen Studien war das G-Allel im Mittel mit etwas niedrigeren 25(OH)D-Werten verbunden.", "hinweis"],
        GG: ["Zwei G-Kopien erkannt", "In großen Studien war das G-Allel im Mittel mit etwas niedrigeren 25(OH)D-Werten verbunden.", "hinweis"]
      },
      action: "Bei begründetem Verdacht 25(OH)D messen lassen; die Supplement-Dosis nicht aus dem Genotyp ableiten.",
      sources: [["PubMed: GWAS zu Vitamin D (PMID 29343764)", "https://pubmed.ncbi.nlm.nih.gov/29343764/"]]
    },
    {
      rsid: "rs12785878",
      alleles: ["G", "T"],
      gene: "DHCR7 / NADSYN1",
      topic: "Vitamin-D-Status (Hautsynthese)",
      category: "Mikronährstoffe",
      evidence: "moderat",
      scope: "DHCR7 beeinflusst, wie viel Vorstufe für die Vitamin-D-Bildung in der Haut zur Verfügung steht. Sonnenexposition bleibt der wichtigste Faktor.",
      outcomes: {
        TT: ["Keine G-Kopie erkannt", "Für diese Variante ergibt sich kein Hinweis auf die mit dem G-Allel verbundenen niedrigeren 25(OH)D-Werte.", "neutral"],
        GT: ["Eine G-Kopie erkannt", "In großen Studien war das G-Allel im Mittel mit etwas niedrigeren 25(OH)D-Werten verbunden.", "hinweis"],
        GG: ["Zwei G-Kopien erkannt", "In großen Studien war das G-Allel im Mittel mit etwas niedrigeren 25(OH)D-Werten verbunden.", "hinweis"]
      },
      action: "Bei begründetem Verdacht 25(OH)D messen lassen; die Supplement-Dosis nicht aus dem Genotyp ableiten.",
      sources: [["PubMed: GWAS zu Vitamin D (PMID 29343764)", "https://pubmed.ncbi.nlm.nih.gov/29343764/"]]
    },
    {
      rsid: "rs1801725",
      alleles: ["G", "T"],
      gene: "CASR",
      topic: "Kalziumspiegel im Blut",
      category: "Mikronährstoffe",
      evidence: "hoch für Biomarker, niedrig individuell",
      scope: "Der Kalzium-Sensor CASR steuert über Nebenschilddrüse und Niere den Blutkalziumspiegel. Die Unterschiede liegen meist im Normbereich.",
      outcomes: {
        GG: ["Keine 986S-Kopie erkannt", "Für diese Variante ergibt sich kein Hinweis auf die mit dem T-Allel verbundenen etwas höheren Kalziumwerte.", "neutral"],
        GT: ["Eine 986S-Kopie erkannt", "Das T-Allel ist im Mittel mit leicht höheren Serum-Kalziumwerten verbunden, meist ohne klinische Bedeutung.", "hinweis"],
        TT: ["Zwei 986S-Kopien erkannt", "Das T-Allel ist im Mittel mit leicht höheren Serum-Kalziumwerten verbunden, meist ohne klinische Bedeutung.", "hinweis"]
      },
      action: "Kalziumzufuhr nicht am Genotyp ausrichten. Auffällige Kalziumwerte ärztlich abklären lassen.",
      sources: [["PubMed: GWAS zu Serumkalzium (PMID 20661308)", "https://pubmed.ncbi.nlm.nih.gov/20661308/"]]
    },
    {
      rsid: "rs4072037",
      alleles: ["C", "T"],
      gene: "MUC1",
      topic: "Magnesiumspiegel im Blut",
      category: "Mikronährstoffe",
      evidence: "moderat für Biomarker; Effekt sehr klein",
      scope: "Der Unterschied beträgt im Mittel nur etwa 0,01 mmol/l und ist für sich genommen nicht relevant. Nierenfunktion, Medikamente (z. B. Protonenpumpenhemmer, Diuretika) und Zufuhr sind entscheidend.",
      outcomes: {
        TT: ["Keine C-Kopie erkannt", "Für diese Variante ergibt sich kein Hinweis auf die mit dem C-Allel verbundenen minimal niedrigeren Magnesiumwerte.", "neutral"],
        CT: ["Eine C-Kopie erkannt", "Das C-Allel ist im Mittel mit minimal niedrigeren Magnesiumwerten verbunden.", "neutral"],
        CC: ["Zwei C-Kopien erkannt", "Das C-Allel ist im Mittel mit minimal niedrigeren Magnesiumwerten verbunden.", "hinweis"]
      },
      action: "Magnesium nicht aufgrund des Genotyps ergänzen. Bei Krämpfen oder Medikamenten mit Magnesiumverlust Serumwert ärztlich prüfen lassen.",
      sources: [["PubMed: GWAS zu Serummagnesium (PMID 20700443)", "https://pubmed.ncbi.nlm.nih.gov/20700443/"]]
    },

    // ---------- Regelsatz 2: Blutfette ----------
    {
      rsid: "rs1260326",
      alleles: ["C", "T"],
      gene: "GCKR",
      topic: "Triglyceride (GCKR)",
      category: "Blutfette",
      evidence: "hoch für Biomarker, niedrig individuell",
      scope: "Das T-Allel ist zugleich mit etwas niedrigerem Nüchternblutzucker verbunden – Einzelvarianten sind selten einfach „gut“ oder „schlecht“.",
      outcomes: {
        CC: ["Keine T-Kopie erkannt", "Für diese Variante ergibt sich kein Hinweis auf die mit dem T-Allel verbundenen höheren Triglyceridwerte.", "neutral"],
        CT: ["Eine T-Kopie erkannt", "Das T-Allel ist im Mittel mit etwas höheren Triglyceridwerten verbunden.", "hinweis"],
        TT: ["Zwei T-Kopien erkannt", "Das T-Allel ist im Mittel mit etwas höheren Triglyceridwerten verbunden.", "hinweis"]
      },
      action: "Triglyceride über ein Lipidprofil messen lassen. Alkohol, Zucker, Gewicht und Bewegung beeinflussen sie stärker als der Genotyp.",
      sources: [["PubMed: GWAS zu Blutfetten (PMID 30275531)", "https://pubmed.ncbi.nlm.nih.gov/30275531/"]]
    },
    {
      rsid: "rs662799",
      alleles: ["A", "G"],
      gene: "APOA5",
      topic: "Triglyceride (APOA5 -1131T>C)",
      category: "Blutfette",
      evidence: "hoch für Biomarker",
      scope: "Das G-Allel (in Genrichtung -1131C) ist in ostasiatischen Populationen deutlich häufiger. Es erhöht im Mittel die Triglyceride, besonders bei fett- und zuckerreicher Kost.",
      outcomes: {
        AA: ["Keine -1131C-Kopie erkannt", "Für diese APOA5-Variante ergibt sich kein Hinweis auf erhöhte Triglyceridwerte.", "neutral"],
        AG: ["Eine -1131C-Kopie erkannt", "Das G-Allel ist im Mittel mit höheren Triglyceridwerten verbunden.", "hinweis"],
        GG: ["Zwei -1131C-Kopien erkannt", "Das G-Allel ist im Mittel mit deutlich höheren Triglyceridwerten verbunden.", "auffaellig"]
      },
      action: "Lipidprofil im Rahmen der Vorsorge messen lassen. Bei erhöhten Triglyceriden sind Alkohol- und Zuckerreduktion sowie Gewicht die wirksamsten Hebel.",
      sources: [["PubMed: GWAS zu Blutfetten (PMID 28334899)", "https://pubmed.ncbi.nlm.nih.gov/28334899/"]]
    },
    {
      rsid: "rs3764261",
      alleles: ["C", "A"],
      gene: "CETP",
      topic: "HDL-Cholesterin",
      category: "Blutfette",
      evidence: "hoch für Biomarker",
      scope: "Höheres HDL durch CETP-Varianten bedeutet nicht automatisch weniger Herz-Kreislauf-Risiko; das ist ein informativer, kein bewertender Befund.",
      outcomes: {
        CC: ["Keine A-Kopie erkannt", "Häufige Ausprägung ohne die mit dem A-Allel verbundenen höheren HDL-Werte.", "neutral"],
        AC: ["Eine A-Kopie erkannt", "Das A-Allel ist im Mittel mit höheren HDL-Cholesterinwerten verbunden.", "neutral"],
        AA: ["Zwei A-Kopien erkannt", "Das A-Allel ist im Mittel mit höheren HDL-Cholesterinwerten verbunden.", "neutral"]
      },
      action: "Gemessene Blutfettwerte sind maßgeblich; der Genotyp ändert keine Empfehlung.",
      sources: [["PubMed: GWAS zu Blutfetten (PMID 20686565)", "https://pubmed.ncbi.nlm.nih.gov/20686565/"]]
    },
    {
      rsid: "rs11591147",
      alleles: ["G", "T"],
      gene: "PCSK9",
      topic: "LDL-Cholesterin (PCSK9 R46L)",
      category: "Blutfette",
      evidence: "hoch",
      scope: "R46L ist eine seltene Variante (etwa 2 Prozent in Europa), die PCSK9 abschwächt und lebenslang niedrigeres LDL bewirkt. Ihr Fehlen ist der Normalfall.",
      outcomes: {
        GG: ["Keine R46L-Kopie erkannt", "Normalfall. Für diese seltene LDL-senkende Variante wurde keine Kopie erkannt.", "neutral"],
        GT: ["Eine R46L-Kopie erkannt", "Die Variante ist im Mittel mit deutlich niedrigerem LDL-Cholesterin und geringerem Herz-Kreislauf-Risiko verbunden.", "neutral"],
        TT: ["Zwei R46L-Kopien erkannt", "Sehr selten. Die Variante ist mit deutlich niedrigerem LDL-Cholesterin verbunden.", "neutral"]
      },
      action: "LDL-Cholesterin trotzdem regulär messen lassen; andere Faktoren können den Effekt überlagern.",
      sources: [["PubMed: GWAS zu Blutfetten (PMID 34887591)", "https://pubmed.ncbi.nlm.nih.gov/34887591/"]]
    },
    {
      rsid: "rs10455872",
      alleles: ["A", "G"],
      gene: "LPA",
      topic: "Lipoprotein(a)",
      category: "Blutfette",
      evidence: "hoch",
      scope: "Lp(a) wird überwiegend genetisch bestimmt, vor allem durch die Zahl der Kringle-IV-Wiederholungen, die Rohdaten nicht erfassen. Diese Variante erfasst nur einen Teil der Menschen mit erhöhtem Lp(a); ihr Fehlen schließt erhöhte Werte nicht aus.",
      outcomes: {
        AA: ["Keine G-Kopie erkannt", "Für diese LPA-Variante wurde kein Hinweis gefunden. Erhöhtes Lp(a) ist über andere Varianten trotzdem möglich.", "neutral"],
        AG: ["Eine G-Kopie erkannt", "Das G-Allel ist mit deutlich erhöhten Lp(a)-Werten verbunden. Erhöhtes Lp(a) ist ein eigenständiger Herz-Kreislauf-Risikofaktor.", "auffaellig"],
        GG: ["Zwei G-Kopien erkannt", "Das G-Allel ist mit deutlich erhöhten Lp(a)-Werten verbunden. Erhöhtes Lp(a) ist ein eigenständiger Herz-Kreislauf-Risikofaktor.", "auffaellig"]
      },
      action: "Lp(a) einmalig im Blut messen lassen – das empfehlen Fachgesellschaften unabhängig vom Genotyp. Lp(a) lässt sich durch Ernährung kaum beeinflussen; erhöhte Werte ärztlich besprechen.",
      sources: [["PubMed: GWAS zu Lipoprotein(a) (PMID 33115273)", "https://pubmed.ncbi.nlm.nih.gov/33115273/"]]
    },

    // ---------- Regelsatz 2: Blutzucker ----------
    {
      rsid: "rs7903146",
      alleles: ["C", "T"],
      gene: "TCF7L2",
      topic: "Typ-2-Diabetes-Veranlagung",
      category: "Blutzucker",
      evidence: "hoch für Populationen, moderat individuell",
      scope: "TCF7L2 ist der am stärksten belegte häufige Genort für Typ-2-Diabetes. Gewicht, Bewegung, Ernährung und Alter bestimmen das Risiko trotzdem weit stärker.",
      outcomes: {
        CC: ["Keine T-Kopie erkannt", "Für diese Variante ergibt sich kein Hinweis auf das mit dem T-Allel verbundene erhöhte Typ-2-Diabetes-Risiko.", "neutral"],
        CT: ["Eine T-Kopie erkannt", "Das T-Allel erhöht das relative Typ-2-Diabetes-Risiko im Mittel um etwa 30 bis 40 Prozent pro Kopie.", "hinweis"],
        TT: ["Zwei T-Kopien erkannt", "Das T-Allel erhöht das relative Typ-2-Diabetes-Risiko im Mittel um etwa 30 bis 40 Prozent pro Kopie.", "auffaellig"]
      },
      action: "Bewegung, Gewicht und ballaststoffreiche Kost wirken unabhängig vom Genotyp. Nüchternblutzucker oder HbA1c im Rahmen der Vorsorge messen lassen.",
      sources: [["PubMed: GWAS zu Typ-2-Diabetes (PMID 30297969)", "https://pubmed.ncbi.nlm.nih.gov/30297969/"]]
    },
    {
      rsid: "rs10830963",
      alleles: ["C", "G"],
      gene: "MTNR1B",
      topic: "Nüchternblutzucker (Melatonin-Rezeptor)",
      category: "Blutzucker",
      evidence: "hoch für Biomarker; Ernährungsbezug niedrig",
      scope: "Studien untersuchen eine Wechselwirkung des G-Allels mit späten Mahlzeiten; das reicht noch nicht für Empfehlungen. Die Allele sind strangsymmetrisch (C/G) – die Auswertung setzt die korrekte Plus-Strang-Orientierung des Exports voraus.",
      outcomes: {
        CC: ["Keine G-Kopie erkannt", "Für diese Variante ergibt sich kein Hinweis auf die mit dem G-Allel verbundenen höheren Nüchternblutzuckerwerte.", "neutral"],
        CG: ["Eine G-Kopie erkannt", "Das G-Allel ist im Mittel mit etwas höherem Nüchternblutzucker und verminderter früher Insulinausschüttung verbunden.", "hinweis"],
        GG: ["Zwei G-Kopien erkannt", "Das G-Allel ist im Mittel mit etwas höherem Nüchternblutzucker und verminderter früher Insulinausschüttung verbunden.", "hinweis"]
      },
      action: "Keine Essenszeiten allein aus dem Genotyp ableiten. Blutzucker im Rahmen der Vorsorge messen lassen.",
      sources: [["PubMed: GWAS zu Glukosewerten (PMID 20081858)", "https://pubmed.ncbi.nlm.nih.gov/20081858/"]]
    },
    {
      rsid: "rs13266634",
      alleles: ["C", "T"],
      gene: "SLC30A8",
      topic: "Zinktransporter ZnT8 / Typ-2-Diabetes",
      category: "Blutzucker",
      evidence: "hoch für Populationen, niedrig individuell",
      scope: "Das Risiko-Allel C ist die häufigere Ausprägung; der Einzeleffekt ist klein. Eine Wechselwirkung mit der Zinkzufuhr ist nicht ausreichend belegt, um daraus Empfehlungen abzuleiten.",
      outcomes: {
        CC: ["Zwei C-Kopien (häufigste Ausprägung)", "Das C-Allel ist mit einem leicht erhöhten Typ-2-Diabetes-Risiko verbunden (im Mittel etwa 10 bis 15 Prozent pro Kopie).", "hinweis"],
        CT: ["Eine C-Kopie erkannt", "Leicht geringeres Risiko als bei zwei C-Kopien; der Unterschied ist klein.", "neutral"],
        TT: ["Keine C-Kopie erkannt", "Die T-Variante ist mit einem leicht niedrigeren Typ-2-Diabetes-Risiko verbunden.", "neutral"]
      },
      action: "Zink nicht aufgrund des Genotyps ergänzen. Allgemeine Diabetes-Vorsorge gilt unverändert.",
      sources: [["PubMed: GWAS zu Typ-2-Diabetes (PMID 32541925)", "https://pubmed.ncbi.nlm.nih.gov/32541925/"]]
    },

    // ---------- Regelsatz 2: Energiehaushalt ----------
    {
      rsid: "rs17782313",
      alleles: ["T", "C"],
      gene: "MC4R",
      topic: "Körpergewicht-Assoziation (MC4R)",
      category: "Energiehaushalt",
      evidence: "moderat für Populationen, niedrig individuell",
      scope: "Der mittlere Effekt beträgt etwa 0,2 kg/m² BMI pro Kopie und ist nicht deterministisch. Seltene, stark wirksame MC4R-Mutationen werden hier nicht erfasst.",
      outcomes: {
        TT: ["Keine C-Kopie erkannt", "Für diese MC4R-Variante wurde keine erhöhte populationsbasierte Gewichtstendenz erkannt.", "neutral"],
        CT: ["Eine C-Kopie erkannt", "Das C-Allel ist in Populationen mit einer kleinen mittleren BMI-Erhöhung assoziiert; es sagt das persönliche Gewicht nicht voraus.", "hinweis"],
        CC: ["Zwei C-Kopien erkannt", "Das C-Allel ist in Populationen mit einer kleinen mittleren BMI-Erhöhung assoziiert; es sagt das persönliche Gewicht nicht voraus.", "hinweis"]
      },
      action: "Keine spezielle Diät aus diesem Befund ableiten. Nachhaltige Gewohnheiten und individuelle klinische Faktoren priorisieren.",
      sources: [["PubMed: MC4R-Variante und BMI (PMID 18454148)", "https://pubmed.ncbi.nlm.nih.gov/18454148/"]]
    },

    // ---------- Regelsatz 2: Harnsäure ----------
    {
      rsid: "rs2231142",
      alleles: ["G", "T"],
      gene: "ABCG2",
      topic: "Harnsäure und Gicht (ABCG2 Q141K)",
      category: "Harnsäure",
      evidence: "hoch",
      scope: "Das T-Allel vermindert die Ausscheidung von Harnsäure über Darm und Niere. Es ist einer der stärksten häufigen genetischen Faktoren für Gicht, aber die meisten Träger entwickeln keine Gicht.",
      outcomes: {
        GG: ["Keine 141K-Kopie erkannt", "Für diese Variante ergibt sich kein Hinweis auf eine verminderte Harnsäureausscheidung.", "neutral"],
        GT: ["Eine 141K-Kopie erkannt", "Das T-Allel ist mit höheren Harnsäurewerten und einem im Mittel deutlich erhöhten Gichtrisiko verbunden.", "hinweis"],
        TT: ["Zwei 141K-Kopien erkannt", "Das T-Allel ist mit höheren Harnsäurewerten und einem im Mittel deutlich erhöhten Gichtrisiko verbunden.", "auffaellig"]
      },
      action: "Bei Gelenkbeschwerden oder familiärer Gicht Harnsäure messen lassen. Alkohol (besonders Bier), zuckergesüßte Getränke und sehr purinreiche Kost erhöhen die Harnsäure unabhängig vom Genotyp.",
      sources: [["PubMed: GWAS zu Harnsäure und Gicht (PMID 38658550)", "https://pubmed.ncbi.nlm.nih.gov/38658550/"]]
    },
    {
      rsid: "rs16890979",
      alleles: ["C", "T"],
      gene: "SLC2A9 (GLUT9)",
      topic: "Harnsäure (GLUT9)",
      category: "Harnsäure",
      evidence: "hoch für Biomarker",
      scope: "GLUT9 transportiert Harnsäure (und Fruktose) in der Niere. Das C-Allel ist die häufigere Ausprägung; das T-Allel senkt die Harnsäure im Mittel.",
      outcomes: {
        CC: ["Zwei C-Kopien (häufigste Ausprägung)", "Im Mittel höhere Harnsäurewerte als bei Trägern des T-Allels.", "hinweis"],
        CT: ["Eine T-Kopie erkannt", "Das T-Allel ist im Mittel mit niedrigeren Harnsäurewerten verbunden.", "neutral"],
        TT: ["Zwei T-Kopien erkannt", "Das T-Allel ist im Mittel mit niedrigeren Harnsäurewerten verbunden.", "neutral"]
      },
      action: "Harnsäure bei Beschwerden messen lassen; Ernährung nicht allein nach dem Genotyp ausrichten.",
      sources: [["PubMed: SLC2A9 und Harnsäure (PMID 18834626)", "https://pubmed.ncbi.nlm.nih.gov/18834626/"]]
    },

    // ---------- Regelsatz 2: Genussmittel ----------
    {
      rsid: "rs4410790",
      alleles: ["T", "C"],
      gene: "AHR",
      topic: "Kaffeekonsum (AHR)",
      category: "Genussmittel",
      evidence: "hoch für Verhalten in Populationen",
      scope: "Die Variante beeinflusst die Regulation koffeinabbauender Enzyme. Menschen mit schnellerem Abbau trinken im Mittel unbewusst etwas mehr Kaffee.",
      outcomes: {
        TT: ["Keine C-Kopie erkannt", "Im Mittel etwas geringerer Kaffeekonsum als bei Trägern des C-Allels.", "neutral"],
        CT: ["Eine C-Kopie erkannt", "Das C-Allel ist im Mittel mit etwas höherem Kaffeekonsum verbunden.", "neutral"],
        CC: ["Zwei C-Kopien erkannt", "Das C-Allel ist im Mittel mit etwas höherem Kaffeekonsum verbunden.", "neutral"]
      },
      action: "Rein informativ. Für die Verträglichkeit sind Schlaf, Herzklopfen und Unruhe maßgeblich.",
      sources: [["PubMed: GWAS zu Kaffeekonsum (PMID 31046077)", "https://pubmed.ncbi.nlm.nih.gov/31046077/"]]
    },
    {
      rsid: "rs2472297",
      alleles: ["C", "T"],
      gene: "CYP1A1 / CYP1A2",
      topic: "Kaffeekonsum (CYP1A1–CYP1A2)",
      category: "Genussmittel",
      evidence: "hoch für Verhalten in Populationen",
      scope: "Die Variante liegt zwischen CYP1A1 und CYP1A2 und ist mit schnellerem Koffeinabbau und höherem Kaffeekonsum assoziiert. Sie ergänzt rs762551.",
      outcomes: {
        CC: ["Keine T-Kopie erkannt", "Häufigste Ausprägung ohne die mit dem T-Allel verbundene Tendenz zu höherem Kaffeekonsum.", "neutral"],
        CT: ["Eine T-Kopie erkannt", "Das T-Allel ist im Mittel mit etwas höherem Kaffeekonsum und schnellerem Koffeinabbau verbunden.", "neutral"],
        TT: ["Zwei T-Kopien erkannt", "Das T-Allel ist im Mittel mit etwas höherem Kaffeekonsum und schnellerem Koffeinabbau verbunden.", "neutral"]
      },
      action: "Rein informativ. Für die Verträglichkeit sind Schlaf, Herzklopfen und Unruhe maßgeblich.",
      sources: [["PubMed: GWAS zu Kaffeekonsum (PMID 31046077)", "https://pubmed.ncbi.nlm.nih.gov/31046077/"]]
    },

    // ---------- Regelsatz 2: Geschmack ----------
    {
      rsid: "rs10246939",
      alleles: ["T", "C"],
      gene: "TAS2R38",
      topic: "Bittergeschmack (PTC/PROP)",
      category: "Geschmack",
      evidence: "hoch für Schmeckfähigkeit; Näherung über eine Einzelvariante",
      scope: "Die Schmeckfähigkeit hängt von einem Haplotyp aus drei Varianten ab (PAV = Schmecker, AVI = Nicht-Schmecker). Hier wird nur rs10246939 (I296V) ausgewertet; das Ergebnis ist eine Näherung. Betroffen ist v. a. die Bitterwahrnehmung bei Kohlgemüse.",
      outcomes: {
        CC: ["Wahrscheinlich Bitter-Schmecker", "Bitterstoffe in Rosenkohl, Brokkoli oder Grapefruit werden wahrscheinlich intensiver wahrgenommen.", "neutral"],
        CT: ["Wahrscheinlich mittlere Bitterwahrnehmung", "Eine Kopie der Schmecker-Variante; die Wahrnehmung liegt meist zwischen beiden Gruppen.", "neutral"],
        TT: ["Wahrscheinlich Nicht-Schmecker für PTC/PROP", "Bestimmte Bitterstoffe werden wahrscheinlich kaum wahrgenommen. Andere Bitterrezeptoren sind davon unberührt.", "neutral"]
      },
      action: "Rein informativ. Wer Kohlgemüse als sehr bitter empfindet, kann Zubereitung (Rösten, Kombination mit Fett oder Säure) anpassen statt es zu meiden.",
      sources: [["PubMed-Suche: TAS2R38 rs10246939", "https://pubmed.ncbi.nlm.nih.gov/?term=TAS2R38+rs10246939"]]
    },
    {
      rsid: "rs72921001",
      alleles: ["C", "A"],
      gene: "OR6A2",
      topic: "Koriander-Geschmack",
      category: "Geschmack",
      evidence: "niedrig (kleiner Effekt)",
      scope: "Die Variante liegt nahe einem Geruchsrezeptor für Aldehyde. Sie erklärt nur einen kleinen Teil, warum Koriander manchen Menschen seifig schmeckt; Gewöhnung spielt eine große Rolle.",
      outcomes: {
        AA: ["Keine C-Kopie erkannt", "Im Mittel etwas seltener seifiger Koriandergeschmack.", "neutral"],
        AC: ["Eine C-Kopie erkannt", "Das C-Allel ist im Mittel leicht häufiger mit seifigem Koriandergeschmack verbunden.", "neutral"],
        CC: ["Zwei C-Kopien erkannt", "Das C-Allel ist im Mittel leicht häufiger mit seifigem Koriandergeschmack verbunden.", "neutral"]
      },
      action: "Rein informativ.",
      sources: [["PubMed-Suche: Koriander-Präferenz OR6A2", "https://pubmed.ncbi.nlm.nih.gov/?term=cilantro+OR6A2+rs72921001"]]
    },

    // ---------- Regelsatz 2: Klinische Hinweise ----------
    {
      rsid: "rs2187668",
      alleles: ["C", "T"],
      gene: "HLA-DQ2.5 (Markervariante)",
      topic: "Zöliakie-Veranlagung (HLA-DQ2.5)",
      category: "Klinischer Hinweis",
      evidence: "hoch für Markerfunktion in Europa; keine Diagnose",
      scope: "rs2187668 markiert HLA-DQ2.5 nur näherungsweise und vor allem bei europäischer Abstammung. Etwa ein Drittel der Bevölkerung trägt DQ2 oder DQ8, aber nur rund 1 Prozent entwickelt Zöliakie.",
      outcomes: {
        CC: ["Kein DQ2.5-Markerallel erkannt", "HLA-DQ2.5 ist damit unwahrscheinlich. DQ8 (siehe rs7454108) und DQ2.2 werden dadurch nicht ausgeschlossen.", "neutral"],
        CT: ["Eine DQ2.5-Markerkopie erkannt", "Hinweis auf HLA-DQ2.5, die häufigste Voraussetzung für Zöliakie. Das allein bedeutet keine Erkrankung.", "hinweis"],
        TT: ["Zwei DQ2.5-Markerkopien erkannt", "Hinweis auf zwei Kopien von HLA-DQ2.5. Das relative Zöliakie-Risiko ist höher, die meisten Träger erkranken trotzdem nicht.", "auffaellig"]
      },
      action: "Glutenfreie Kost nicht aufgrund dieses Befunds beginnen. Bei Beschwerden Zöliakie-Antikörper bestimmen lassen – vor einer Ernährungsumstellung, da glutenfreie Kost die Tests verfälscht.",
      sources: [
        ["PubMed: GWAS zu Zöliakie (PMID 20190752)", "https://pubmed.ncbi.nlm.nih.gov/20190752/"],
        ["PubMed-Suche: HLA-Tag-SNPs für Zöliakie", "https://pubmed.ncbi.nlm.nih.gov/?term=rs2187668+rs7454108+celiac"]
      ]
    },
    {
      rsid: "rs7454108",
      alleles: ["T", "C"],
      gene: "HLA-DQ8 (Markervariante)",
      topic: "Zöliakie-Veranlagung (HLA-DQ8)",
      category: "Klinischer Hinweis",
      evidence: "moderat für Markerfunktion in Europa; keine Diagnose",
      scope: "rs7454108 markiert HLA-DQ8 nur näherungsweise. HLA-Typisierung im Labor ist deutlich genauer.",
      outcomes: {
        TT: ["Kein DQ8-Markerallel erkannt", "HLA-DQ8 ist damit unwahrscheinlich. DQ2 (siehe rs2187668) wird dadurch nicht ausgeschlossen.", "neutral"],
        CT: ["Eine DQ8-Markerkopie erkannt", "Hinweis auf HLA-DQ8, eine weniger häufige Voraussetzung für Zöliakie. Das allein bedeutet keine Erkrankung.", "hinweis"],
        CC: ["Zwei DQ8-Markerkopien erkannt", "Hinweis auf zwei Kopien von HLA-DQ8. Das allein bedeutet keine Erkrankung.", "hinweis"]
      },
      action: "Glutenfreie Kost nicht aufgrund dieses Befunds beginnen. Bei Beschwerden Zöliakie-Antikörper bestimmen lassen – vor einer Ernährungsumstellung.",
      sources: [["PubMed-Suche: HLA-Tag-SNPs für Zöliakie", "https://pubmed.ncbi.nlm.nih.gov/?term=rs2187668+rs7454108+celiac"]]
    },

    // ---------- Regelsatz 3: Gerinnung ----------
    {
      rsid: "rs6025",
      alleles: ["C", "T"],
      gene: "F5",
      topic: "Thromboseneigung (Faktor-V-Leiden)",
      category: "Klinischer Hinweis",
      evidence: "hoch",
      scope: "Faktor-V-Leiden ist die häufigste erbliche Thromboseneigung in Europa (etwa 3 bis 8 Prozent Träger). Das Risiko steigt vor allem zusammen mit östrogenhaltiger Verhütung, Hormontherapie, Schwangerschaft, Operationen, langer Bettlägerigkeit oder Flugreisen und Rauchen.",
      outcomes: {
        CC: ["Keine Faktor-V-Leiden-Kopie erkannt", "Für diese Variante wurde nichts gefunden. Andere Gerinnungsstörungen werden dadurch nicht ausgeschlossen.", "neutral"],
        CT: ["Eine Faktor-V-Leiden-Kopie erkannt", "Das Risiko für venöse Thrombosen ist im Mittel etwa 3- bis 8-fach erhöht. Die meisten Träger haben trotzdem nie eine Thrombose.", "klinisch"],
        TT: ["Zwei Faktor-V-Leiden-Kopien erkannt", "Das Thromboserisiko ist deutlich erhöht. Eine ärztliche Abklärung ist besonders wichtig.", "klinisch"]
      },
      action: "Im Labor bestätigen lassen und vor östrogenhaltiger Verhütung, Hormontherapie, Schwangerschaft oder Operationen ärztlich ansprechen. Keine Gerinnungshemmer auf eigene Faust.",
      sources: [["PubMed-Suche: Faktor-V-Leiden und venöse Thrombose", "https://pubmed.ncbi.nlm.nih.gov/?term=factor+V+Leiden+venous+thromboembolism+risk"]]
    },
    {
      rsid: "rs1799963",
      alleles: ["G", "A"],
      gene: "F2",
      topic: "Thromboseneigung (Prothrombin G20210A)",
      category: "Klinischer Hinweis",
      evidence: "hoch; seltene Variante",
      scope: "Etwa 2 Prozent der Europäer tragen eine Kopie. Bei seltenen Varianten sind Fehlbestimmungen in Rohdaten deutlich häufiger als bei häufigen – ein Treffer muss bestätigt werden.",
      outcomes: {
        GG: ["Keine G20210A-Kopie erkannt", "Für diese Variante wurde nichts gefunden. Andere Gerinnungsstörungen werden dadurch nicht ausgeschlossen.", "neutral"],
        AG: ["Eine G20210A-Kopie erkannt", "Das Risiko für venöse Thrombosen ist im Mittel etwa 2- bis 4-fach erhöht.", "klinisch"],
        AA: ["Zwei G20210A-Kopien erkannt", "Sehr seltener Befund mit deutlich erhöhtem Thromboserisiko.", "klinisch"]
      },
      action: "Im Labor bestätigen lassen und vor östrogenhaltiger Verhütung, Hormontherapie, Schwangerschaft oder Operationen ärztlich ansprechen.",
      sources: [["PubMed-Suche: Prothrombin G20210A und Thrombose", "https://pubmed.ncbi.nlm.nih.gov/?term=prothrombin+G20210A+venous+thrombosis"]]
    },

    // ---------- Regelsatz 3: Lunge & Leber ----------
    {
      rsid: "rs28929474",
      alleles: ["C", "T"],
      gene: "SERPINA1",
      topic: "Alpha-1-Antitrypsin (PiZ)",
      category: "Lunge & Leber",
      evidence: "hoch; seltene Variante",
      scope: "Alpha-1-Antitrypsin schützt Lunge und Leber. Geprüft wird nur die Z-Variante; die S-Variante (strangsymmetrisch) und seltene Varianten werden nicht erfasst. Seltene Treffer in Rohdaten müssen bestätigt werden.",
      outcomes: {
        CC: ["Keine Z-Kopie erkannt", "Für die häufigste schwere Variante wurde nichts gefunden.", "neutral"],
        CT: ["Eine Z-Kopie erkannt (PiMZ)", "Trägerstatus. Meist ohne Beschwerden, aber Rauchen und Alkohol schaden Lunge und Leber bei Trägern stärker.", "auffaellig"],
        TT: ["Zwei Z-Kopien erkannt (PiZZ)", "Hinweis auf schweren Alpha-1-Antitrypsin-Mangel mit erhöhtem Risiko für Lungenemphysem und Lebererkrankung.", "klinisch"]
      },
      action: "Alpha-1-Antitrypsin im Blut bestimmen lassen. Nicht rauchen, Passivrauch meiden, Alkohol begrenzen. Bei Befundbestätigung Familienangehörige informieren.",
      sources: [["PubMed-Suche: Alpha-1-Antitrypsin PiZ", "https://pubmed.ncbi.nlm.nih.gov/?term=alpha-1+antitrypsin+deficiency+PiZ+rs28929474"]]
    },
    {
      rsid: "rs16969968",
      alleles: ["G", "A"],
      gene: "CHRNA5",
      topic: "Nikotinabhängigkeit und Lungenkrebsrisiko bei Rauchern",
      category: "Lunge & Leber",
      evidence: "hoch für Populationen",
      scope: "Die Variante verändert einen Nikotinrezeptor. Ohne Rauchen hat sie kaum Bedeutung.",
      outcomes: {
        GG: ["Keine A-Kopie erkannt", "Für diese Variante ergibt sich kein Hinweis auf eine erhöhte Neigung zur Nikotinabhängigkeit.", "neutral"],
        AG: ["Eine A-Kopie erkannt", "Raucher mit dem A-Allel rauchen im Mittel mehr, werden leichter abhängig und haben ein etwas höheres Lungenkrebsrisiko.", "hinweis"],
        AA: ["Zwei A-Kopien erkannt", "Raucher mit zwei A-Allelen werden im Mittel deutlich leichter abhängig und haben ein höheres Lungenkrebsrisiko.", "auffaellig"]
      },
      action: "Nicht mit dem Rauchen beginnen. Beim Aufhören professionelle und medikamentöse Unterstützung nutzen – Träger profitieren davon in Studien besonders.",
      sources: [["PubMed-Suche: CHRNA5 rs16969968", "https://pubmed.ncbi.nlm.nih.gov/?term=CHRNA5+rs16969968+smoking+lung+cancer"]]
    },

    // ---------- Regelsatz 3: Herz & Gefäße ----------
    {
      rsid: "rs10757274",
      alleles: ["A", "G"],
      gene: "CDKN2B-AS1 (9p21)",
      topic: "Koronare Herzkrankheit (9p21)",
      category: "Herz & Gefäße",
      evidence: "hoch für Populationen, niedrig individuell",
      scope: "Die Region 9p21 ist der am besten belegte häufige Genort für Herzinfarkt. Rauchen, Blutdruck, LDL, Diabetes und Bewegung wiegen schwerer. In einer großen Studie schwächte eine an rohem Gemüse und Obst reiche Kost den Effekt dieser Region ab.",
      outcomes: {
        AA: ["Keine G-Kopie erkannt", "Für diese Region ergibt sich kein zusätzliches genetisches Herzrisiko.", "neutral"],
        AG: ["Eine G-Kopie erkannt", "Das G-Allel erhöht das relative Risiko für koronare Herzkrankheit im Mittel um etwa 15 bis 30 Prozent pro Kopie.", "hinweis"],
        GG: ["Zwei G-Kopien erkannt", "Das G-Allel erhöht das relative Risiko für koronare Herzkrankheit im Mittel um etwa 15 bis 30 Prozent pro Kopie.", "auffaellig"]
      },
      action: "Blutdruck und Blutfette regelmäßig messen lassen, nicht rauchen, regelmäßig bewegen.",
      sources: [["PubMed: 9p21 und koronare Herzkrankheit (PMID 22751097)", "https://pubmed.ncbi.nlm.nih.gov/22751097/"]]
    },
    {
      rsid: "rs2200733",
      alleles: ["C", "T"],
      gene: "PITX2 (4q25)",
      topic: "Vorhofflimmern",
      category: "Herz & Gefäße",
      evidence: "hoch für Populationen, niedrig individuell",
      scope: "Vorhofflimmern wird im Alter häufig. Beeinflussbar sind vor allem Blutdruck, Alkohol, Übergewicht und Schlafapnoe.",
      outcomes: {
        CC: ["Keine T-Kopie erkannt", "Für diese Variante ergibt sich kein erhöhtes genetisches Risiko für Vorhofflimmern.", "neutral"],
        CT: ["Eine T-Kopie erkannt", "Das T-Allel ist in europäischen Studien mit einem etwa 1,5- bis 1,7-fach erhöhten relativen Risiko für Vorhofflimmern verbunden.", "hinweis"],
        TT: ["Zwei T-Kopien erkannt", "Das T-Allel ist in europäischen Studien mit einem erhöhten relativen Risiko für Vorhofflimmern verbunden.", "hinweis"]
      },
      action: "Bei Herzstolpern oder unregelmäßigem Puls ärztlich abklären lassen; ab etwa 65 den Puls gelegentlich selbst tasten.",
      sources: [["PubMed: GWAS zu Vorhofflimmern (PMID 17603472)", "https://pubmed.ncbi.nlm.nih.gov/17603472/"]]
    },

    // ---------- Regelsatz 3: Augen ----------
    {
      rsid: "rs1061170",
      alleles: ["T", "C"],
      gene: "CFH",
      topic: "Altersabhängige Makuladegeneration (CFH Y402H)",
      category: "Augen",
      evidence: "hoch",
      scope: "Makuladegeneration (AMD) betrifft vor allem Menschen über 60. Rauchen ist der wichtigste beeinflussbare Faktor; eine an grünem Blattgemüse und Fisch reiche Kost ist mit geringerem Risiko verbunden.",
      outcomes: {
        TT: ["Keine 402H-Kopie erkannt", "Für diese Variante ergibt sich kein erhöhtes genetisches AMD-Risiko.", "neutral"],
        CT: ["Eine 402H-Kopie erkannt", "Das relative AMD-Risiko ist im Mittel etwa 2- bis 3-fach erhöht.", "hinweis"],
        CC: ["Zwei 402H-Kopien erkannt", "Das relative AMD-Risiko ist im Mittel etwa 5- bis 7-fach erhöht.", "auffaellig"]
      },
      action: "Nicht rauchen. Ab etwa 50 regelmäßig augenärztlich die Makula untersuchen lassen. Spezielle AMD-Präparate nur bei diagnostizierter AMD und nach augenärztlichem Rat.",
      sources: [["PubMed: GWAS zu Makuladegeneration (PMID 21665990)", "https://pubmed.ncbi.nlm.nih.gov/21665990/"]]
    },
    {
      rsid: "rs10490924",
      alleles: ["G", "T"],
      gene: "ARMS2",
      topic: "Altersabhängige Makuladegeneration (ARMS2)",
      category: "Augen",
      evidence: "hoch",
      scope: "ARMS2 ist neben CFH der zweite große Genort für AMD. Rauchen verstärkt das Risiko besonders.",
      outcomes: {
        GG: ["Keine T-Kopie erkannt", "Für diese Variante ergibt sich kein erhöhtes genetisches AMD-Risiko.", "neutral"],
        GT: ["Eine T-Kopie erkannt", "Das relative AMD-Risiko ist im Mittel etwa 2- bis 3-fach erhöht.", "hinweis"],
        TT: ["Zwei T-Kopien erkannt", "Das relative AMD-Risiko ist im Mittel deutlich erhöht (etwa 7- bis 8-fach).", "auffaellig"]
      },
      action: "Nicht rauchen. Ab etwa 50 regelmäßig augenärztlich die Makula untersuchen lassen.",
      sources: [["PubMed: GWAS zu Makuladegeneration (PMID 21665990)", "https://pubmed.ncbi.nlm.nih.gov/21665990/"]]
    },

    // ---------- Regelsatz 3: Medikamente (Pharmakogenetik) ----------
    {
      rsid: "rs4244285",
      alleles: ["G", "A"],
      gene: "CYP2C19 (*2)",
      topic: "Medikamentenabbau CYP2C19 (*2)",
      category: "Medikamente",
      evidence: "hoch (CPIC-Leitlinien)",
      scope: "CYP2C19 baut u. a. Clopidogrel, Säureblocker (Omeprazol, Pantoprazol) und einige Antidepressiva (Citalopram, Sertralin) um. Zusammen mit *17 (rs12248560) bestimmt *2 einen großen Teil des Status; seltenere Varianten werden nicht geprüft.",
      outcomes: {
        GG: ["Keine *2-Kopie erkannt", "Für diese häufige Funktionsverlust-Variante wurde nichts gefunden.", "neutral"],
        AG: ["Eine *2-Kopie erkannt (wahrscheinlich intermediärer Metabolisierer)", "Clopidogrel wird schlechter aktiviert; manche Säureblocker und Antidepressiva wirken eventuell stärker.", "auffaellig"],
        AA: ["Zwei *2-Kopien erkannt (wahrscheinlich langsamer Metabolisierer)", "Clopidogrel wirkt wahrscheinlich kaum. Für mehrere Medikamente empfehlen Leitlinien Alternativen oder angepasste Dosen.", "klinisch"]
      },
      action: "Befund in den Medikationsplan aufnehmen und bei Ärztin, Arzt oder Apotheke ansprechen. Medikamente nie eigenmächtig absetzen oder anders dosieren.",
      sources: [["CPIC: Pharmakogenetische Leitlinien", "https://cpicpgx.org/guidelines/"]]
    },
    {
      rsid: "rs12248560",
      alleles: ["C", "T"],
      gene: "CYP2C19 (*17)",
      topic: "Medikamentenabbau CYP2C19 (*17)",
      category: "Medikamente",
      evidence: "hoch (CPIC-Leitlinien)",
      scope: "*17 steigert die CYP2C19-Aktivität. Zusammen mit *2 bestimmt es den Metabolisierer-Typ; die App kombiniert beide nicht automatisch.",
      outcomes: {
        CC: ["Keine *17-Kopie erkannt", "Für diese Variante mit gesteigerter Aktivität wurde nichts gefunden.", "neutral"],
        CT: ["Eine *17-Kopie erkannt (eher schneller Abbau)", "Manche Säureblocker und Antidepressiva können schwächer wirken.", "hinweis"],
        TT: ["Zwei *17-Kopien erkannt (wahrscheinlich ultraschneller Metabolisierer)", "Manche Säureblocker und Antidepressiva wirken wahrscheinlich schwächer; Leitlinien empfehlen teils Alternativen.", "auffaellig"]
      },
      action: "Befund in den Medikationsplan aufnehmen und bei Ärztin, Arzt oder Apotheke ansprechen. Medikamente nie eigenmächtig absetzen oder anders dosieren.",
      sources: [["CPIC: Pharmakogenetische Leitlinien", "https://cpicpgx.org/guidelines/"]]
    },
    {
      rsid: "rs1799853",
      alleles: ["C", "T"],
      gene: "CYP2C9 (*2)",
      topic: "Medikamentenabbau CYP2C9 (*2)",
      category: "Medikamente",
      evidence: "hoch (CPIC-Leitlinien)",
      scope: "CYP2C9 baut u. a. Vitamin-K-Antagonisten (Warfarin), einige Schmerzmittel (NSAR wie Ibuprofen, Celecoxib), Phenytoin und Sulfonylharnstoffe ab.",
      outcomes: {
        CC: ["Keine *2-Kopie erkannt", "Für diese Variante wurde nichts gefunden.", "neutral"],
        CT: ["Eine *2-Kopie erkannt", "Leicht verlangsamter Abbau der genannten Medikamente; Wirkung und Nebenwirkungen können stärker ausfallen.", "hinweis"],
        TT: ["Zwei *2-Kopien erkannt", "Verlangsamter Abbau der genannten Medikamente; Leitlinien empfehlen teils niedrigere Startdosen.", "auffaellig"]
      },
      action: "Befund in den Medikationsplan aufnehmen und bei Ärztin, Arzt oder Apotheke ansprechen. Schmerzmittel nicht dauerhaft ohne Rücksprache einnehmen.",
      sources: [["CPIC: Pharmakogenetische Leitlinien", "https://cpicpgx.org/guidelines/"]]
    },
    {
      rsid: "rs1057910",
      alleles: ["A", "C"],
      gene: "CYP2C9 (*3)",
      topic: "Medikamentenabbau CYP2C9 (*3)",
      category: "Medikamente",
      evidence: "hoch (CPIC-Leitlinien)",
      scope: "*3 vermindert die CYP2C9-Aktivität stärker als *2. Betroffen sind u. a. Warfarin, NSAR, Phenytoin und Sulfonylharnstoffe.",
      outcomes: {
        AA: ["Keine *3-Kopie erkannt", "Für diese Variante wurde nichts gefunden.", "neutral"],
        AC: ["Eine *3-Kopie erkannt", "Deutlich verlangsamter Abbau der genannten Medikamente; Wirkung und Nebenwirkungen können stärker ausfallen.", "auffaellig"],
        CC: ["Zwei *3-Kopien erkannt", "Stark verlangsamter Abbau; Leitlinien empfehlen für mehrere Medikamente deutlich angepasste Dosen oder Alternativen.", "klinisch"]
      },
      action: "Befund in den Medikationsplan aufnehmen und bei Ärztin, Arzt oder Apotheke ansprechen. Schmerzmittel nicht dauerhaft ohne Rücksprache einnehmen.",
      sources: [["CPIC: Pharmakogenetische Leitlinien", "https://cpicpgx.org/guidelines/"]]
    },
    {
      rsid: "rs9923231",
      alleles: ["C", "T"],
      gene: "VKORC1",
      topic: "Empfindlichkeit für Gerinnungshemmer (Vitamin-K-Antagonisten)",
      category: "Medikamente",
      evidence: "hoch (CPIC-Leitlinien)",
      scope: "VKORC1 ist das Zielenzym von Warfarin und Phenprocoumon (Marcumar). Die Variante beeinflusst, wie viel Wirkstoff nötig ist.",
      outcomes: {
        CC: ["Keine T-Kopie erkannt", "Übliche Empfindlichkeit für Vitamin-K-Antagonisten.", "neutral"],
        CT: ["Eine T-Kopie erkannt", "Höhere Empfindlichkeit für Vitamin-K-Antagonisten; oft reicht eine niedrigere Dosis.", "hinweis"],
        TT: ["Zwei T-Kopien erkannt", "Deutlich höhere Empfindlichkeit für Vitamin-K-Antagonisten; meist ist eine niedrigere Dosis nötig.", "auffaellig"]
      },
      action: "Bei einer Verordnung von Gerinnungshemmern ansprechen. Die Dosierung erfolgt immer ärztlich anhand der Gerinnungswerte.",
      sources: [["CPIC: Pharmakogenetische Leitlinien", "https://cpicpgx.org/guidelines/"]]
    },
    {
      rsid: "rs4149056",
      alleles: ["T", "C"],
      gene: "SLCO1B1 (*5)",
      topic: "Statin-Verträglichkeit (Muskelbeschwerden)",
      category: "Medikamente",
      evidence: "hoch (CPIC-Leitlinien)",
      scope: "SLCO1B1 transportiert Statine in die Leber. Bei verminderter Funktion steigen die Blutspiegel, vor allem von Simvastatin.",
      outcomes: {
        TT: ["Keine *5-Kopie erkannt", "Übliche Statin-Verträglichkeit für diese Variante.", "neutral"],
        CT: ["Eine *5-Kopie erkannt", "Erhöhte Simvastatin-Spiegel und ein höheres Risiko für Muskelbeschwerden unter Statinen.", "hinweis"],
        CC: ["Zwei *5-Kopien erkannt", "Deutlich erhöhtes Risiko für Muskelschäden unter Simvastatin; Leitlinien empfehlen Alternativen oder niedrigere Dosen.", "auffaellig"]
      },
      action: "Bei einer Statin-Verordnung ansprechen. Muskelschmerzen unter Statinen ärztlich melden, Statine aber nicht eigenmächtig absetzen.",
      sources: [["CPIC: Pharmakogenetische Leitlinien", "https://cpicpgx.org/guidelines/"]]
    },
    {
      rsid: "rs3918290",
      alleles: ["C", "T"],
      gene: "DPYD (*2A)",
      topic: "Verträglichkeit von 5-FU/Capecitabin (Chemotherapie)",
      category: "Medikamente",
      evidence: "hoch; seltene Variante",
      scope: "Das Enzym DPD baut die Krebsmedikamente 5-Fluorouracil und Capecitabin ab. In Deutschland wird vor einer solchen Therapie ohnehin auf DPD-Mangel getestet. Seltene Treffer in Rohdaten sind häufig Fehlbestimmungen.",
      outcomes: {
        CC: ["Keine *2A-Kopie erkannt", "Für diese Variante wurde nichts gefunden. Andere DPYD-Varianten werden nicht geprüft.", "neutral"],
        CT: ["Eine *2A-Kopie erkannt", "Hinweis auf verminderte DPD-Aktivität: 5-FU und Capecitabin können schwere, lebensbedrohliche Nebenwirkungen verursachen.", "klinisch"],
        TT: ["Zwei *2A-Kopien erkannt", "Hinweis auf fehlende DPD-Aktivität: 5-FU und Capecitabin sind dann in der Regel nicht anwendbar.", "klinisch"]
      },
      action: "Im Labor bestätigen lassen und vor jeder Chemotherapie mit 5-FU oder Capecitabin dem Behandlungsteam mitteilen.",
      sources: [["CPIC: Pharmakogenetische Leitlinien", "https://cpicpgx.org/guidelines/"]]
    },

    // ---------- Regelsatz 3: Fitness & Schlaf ----------
    {
      rsid: "rs1815739",
      alleles: ["C", "T"],
      gene: "ACTN3",
      topic: "Muskelfasertyp (ACTN3 R577X)",
      category: "Fitness & Schlaf",
      evidence: "moderat für Leistungssport, niedrig für den Alltag",
      scope: "Alpha-Actinin-3 kommt in schnellen Muskelfasern vor. Etwa 18 Prozent der Europäer bilden es nicht – gesundheitlich unbedenklich.",
      outcomes: {
        CC: ["Zwei funktionsfähige Kopien (RR)", "Diese Ausprägung ist bei Sprint- und Kraftathleten überdurchschnittlich häufig.", "neutral"],
        CT: ["Eine funktionsfähige Kopie (RX)", "Häufige Mischform ohne klare Ausrichtung.", "neutral"],
        TT: ["Kein Alpha-Actinin-3 (XX)", "Diese Ausprägung ist bei Ausdauerathleten etwas häufiger und bei Spitzensprintern selten.", "neutral"]
      },
      action: "Rein informativ. Jeder Genotyp profitiert von einer Kombination aus Kraft- und Ausdauertraining.",
      sources: [["PubMed-Suche: ACTN3 R577X", "https://pubmed.ncbi.nlm.nih.gov/?term=ACTN3+R577X+rs1815739"]]
    },
    {
      rsid: "rs5751876",
      alleles: ["T", "C"],
      gene: "ADORA2A",
      topic: "Koffein, Unruhe und Schlaf",
      category: "Fitness & Schlaf",
      evidence: "niedrig bis moderat (kleinere Studien)",
      scope: "ADORA2A ist der Rezeptor, an dem Koffein wach macht. Die Variante beeinflusst die Empfindlichkeit, nicht den Abbau (dafür siehe CYP1A2).",
      outcomes: {
        CC: ["Keine T-Kopie erkannt", "In Studien eher geringere koffeinbedingte Unruhe.", "neutral"],
        CT: ["Eine T-Kopie erkannt", "Mittlere Empfindlichkeit.", "neutral"],
        TT: ["Zwei T-Kopien erkannt", "In Studien häufiger Unruhe, Angstgefühle und gestörter Schlaf nach Koffein.", "hinweis"]
      },
      action: "Auf die eigene Reaktion achten: Wer nach Kaffee unruhig wird oder schlecht schläft, profitiert von weniger oder früherem Koffein.",
      sources: [["PubMed-Suche: ADORA2A Koffein Angst Schlaf", "https://pubmed.ncbi.nlm.nih.gov/?term=ADORA2A+rs5751876+caffeine+anxiety+sleep"]]
    },

    // ---------- Regelsatz 4: Leber ----------
    {
      rsid: "rs738409",
      alleles: ["C", "G"],
      gene: "PNPLA3 (I148M)",
      topic: "Fettleber-Veranlagung (PNPLA3)",
      category: "Lunge & Leber",
      evidence: "hoch",
      scope: "PNPLA3 I148M ist der stärkste häufige genetische Faktor für Fettleber und deren Folgeschäden. Die Variante wirkt vor allem zusammen mit Übergewicht, Zucker (Fruktose) und Alkohol. Die Allele sind strangsymmetrisch (C/G) – die Auswertung setzt die korrekte Plus-Strang-Orientierung des Exports voraus.",
      outcomes: {
        CC: ["Keine 148M-Kopie erkannt", "Für diese Variante ergibt sich kein erhöhtes genetisches Fettleberrisiko.", "neutral"],
        CG: ["Eine 148M-Kopie erkannt", "Im Mittel mehr Leberfett und höhere Leberwerte; das Risiko für Fettleber-Folgeschäden ist erhöht.", "hinweis"],
        GG: ["Zwei 148M-Kopien erkannt", "Deutlich mehr Leberfett und ein im Mittel etwa 2- bis 3-fach höheres Risiko für Leberentzündung und -vernarbung bei Fettleber.", "auffaellig"]
      },
      action: "Leberwerte (GPT/ALT) bei der nächsten Vorsorge prüfen lassen. Gewicht, Zucker und Alkohol sind bei dieser Variante besonders wirksame Hebel.",
      sources: [["PubMed: Leberwerte und PNPLA3 (PMID 33547301)", "https://pubmed.ncbi.nlm.nih.gov/33547301/"]]
    },
    {
      rsid: "rs58542926",
      alleles: ["C", "T"],
      gene: "TM6SF2 (E167K)",
      topic: "Fettleber-Veranlagung (TM6SF2)",
      category: "Lunge & Leber",
      evidence: "hoch",
      scope: "Die Variante hält Fett in der Leber zurück: mehr Leberfett, aber im Mittel etwas niedrigere Blutfette. Sie wirkt zusammen mit PNPLA3.",
      outcomes: {
        CC: ["Keine 167K-Kopie erkannt", "Für diese Variante ergibt sich kein erhöhtes genetisches Fettleberrisiko.", "neutral"],
        CT: ["Eine 167K-Kopie erkannt", "Im Mittel mehr Leberfett und höhere Leberwerte, dafür etwas niedrigeres LDL-Cholesterin.", "hinweis"],
        TT: ["Zwei 167K-Kopien erkannt", "Deutlich mehr Leberfett im Mittel; erhöhtes Risiko für Fettleber-Folgeschäden.", "auffaellig"]
      },
      action: "Leberwerte (GPT/ALT) bei der nächsten Vorsorge prüfen lassen; Zucker, Alkohol und Bauchfett reduzieren.",
      sources: [["PubMed: GWAS zu Leberfett (PMID 34957434)", "https://pubmed.ncbi.nlm.nih.gov/34957434/"]]
    },
    {
      rsid: "rs887829",
      alleles: ["C", "T"],
      gene: "UGT1A1 (*80/*28)",
      topic: "Gilbert-Syndrom und Bilirubin",
      category: "Lunge & Leber",
      evidence: "hoch",
      scope: "rs887829 markiert die UGT1A1-Varianten, die zum Gilbert-Syndrom führen (harmlos erhöhtes Bilirubin, bis 10 Prozent der Bevölkerung). Relevant ist es auch für das Krebsmedikament Irinotecan.",
      outcomes: {
        CC: ["Keine Gilbert-Markerkopie erkannt", "Übliche Bilirubin-Verarbeitung für diese Variante.", "neutral"],
        CT: ["Eine Gilbert-Markerkopie erkannt", "Im Mittel leicht höheres Bilirubin; meist ohne Bedeutung.", "neutral"],
        TT: ["Zwei Gilbert-Markerkopien erkannt", "Wahrscheinlich Gilbert-Syndrom: harmlos erhöhtes Bilirubin, das bei Fasten, Infekten oder Schlafmangel zu leicht gelblichen Augen führen kann. Irinotecan kann stärkere Nebenwirkungen verursachen.", "hinweis"]
      },
      action: "Erhöhtes Bilirubin in Laborbefunden damit erklären lassen. Vor einer Therapie mit Irinotecan dem Behandlungsteam mitteilen.",
      sources: [["PubMed: Bilirubin-Werte und UGT1A1 (PMID 35050183)", "https://pubmed.ncbi.nlm.nih.gov/35050183/"]]
    },

    // ---------- Regelsatz 4: Blutfette ----------
    {
      rsid: "rs646776",
      alleles: ["C", "T"],
      gene: "CELSR2 / SORT1",
      topic: "LDL-Cholesterin (SORT1)",
      category: "Blutfette",
      evidence: "hoch für Biomarker",
      scope: "Die Region 1p13 steuert, wie viel LDL die Leber abgibt. Das T-Allel ist die häufigere Ausprägung.",
      outcomes: {
        CC: ["Keine T-Kopie erkannt", "Das C-Allel ist im Mittel mit niedrigerem LDL-Cholesterin verbunden.", "neutral"],
        CT: ["Eine T-Kopie erkannt", "Im Mittel etwas höheres LDL als bei CC.", "neutral"],
        TT: ["Zwei T-Kopien (häufigste Ausprägung)", "Im Mittel höheres LDL-Cholesterin als bei Trägern des C-Allels.", "hinweis"]
      },
      action: "LDL-Cholesterin im Rahmen der Vorsorge messen lassen.",
      sources: [["PubMed: GWAS zu Blutfetten (PMID 29507422)", "https://pubmed.ncbi.nlm.nih.gov/29507422/"]]
    },
    {
      rsid: "rs6511720",
      alleles: ["G", "T"],
      gene: "LDLR",
      topic: "LDL-Cholesterin (LDL-Rezeptor)",
      category: "Blutfette",
      evidence: "hoch für Biomarker",
      scope: "Der LDL-Rezeptor holt LDL aus dem Blut. Das seltenere T-Allel steigert seine Wirkung. Seltene, stark wirksame LDLR-Mutationen (familiäre Hypercholesterinämie) werden hier nicht erfasst.",
      outcomes: {
        GG: ["Keine T-Kopie erkannt", "Normalfall. Für diese LDL-senkende Variante wurde keine Kopie erkannt.", "neutral"],
        GT: ["Eine T-Kopie erkannt", "Im Mittel niedrigeres LDL-Cholesterin.", "neutral"],
        TT: ["Zwei T-Kopien erkannt", "Im Mittel deutlich niedrigeres LDL-Cholesterin.", "neutral"]
      },
      action: "Gemessene Blutfettwerte sind maßgeblich.",
      sources: [["PubMed: GWAS zu Blutfetten (PMID 20686565)", "https://pubmed.ncbi.nlm.nih.gov/20686565/"]]
    },

    // ---------- Regelsatz 4: Blutzucker ----------
    {
      rsid: "rs10811661",
      alleles: ["T", "C"],
      gene: "CDKN2A/B",
      topic: "Typ-2-Diabetes-Veranlagung (CDKN2A/B)",
      category: "Blutzucker",
      evidence: "hoch für Populationen, niedrig individuell",
      scope: "Das Risiko-Allel T ist die häufigere Ausprägung und beeinflusst die Insulinproduktion. Der Einzeleffekt ist klein.",
      outcomes: {
        TT: ["Zwei T-Kopien (häufigste Ausprägung)", "Leicht erhöhtes Typ-2-Diabetes-Risiko gegenüber C-Trägern (im Mittel etwa 15 bis 20 Prozent pro Kopie).", "hinweis"],
        CT: ["Eine C-Kopie erkannt", "Leicht geringeres Risiko als bei TT.", "neutral"],
        CC: ["Zwei C-Kopien erkannt", "Leicht geringeres Typ-2-Diabetes-Risiko.", "neutral"]
      },
      action: "Allgemeine Diabetes-Vorsorge: Bewegung, Gewicht, ballaststoffreiche Kost; HbA1c gelegentlich messen lassen.",
      sources: [["PubMed: GWAS zu Typ-2-Diabetes (PMID 32541925)", "https://pubmed.ncbi.nlm.nih.gov/32541925/"]]
    },
    {
      rsid: "rs5219",
      alleles: ["C", "T"],
      gene: "KCNJ11 (E23K)",
      topic: "Typ-2-Diabetes-Veranlagung (KCNJ11)",
      category: "Blutzucker",
      evidence: "hoch für Populationen, niedrig individuell",
      scope: "KCNJ11 steuert die Insulinausschüttung der Bauchspeicheldrüse. Der Einzeleffekt ist klein.",
      outcomes: {
        CC: ["Keine 23K-Kopie erkannt", "Für diese Variante ergibt sich kein erhöhtes genetisches Diabetesrisiko.", "neutral"],
        CT: ["Eine 23K-Kopie erkannt", "Leicht erhöhtes Typ-2-Diabetes-Risiko (im Mittel etwa 10 bis 15 Prozent).", "hinweis"],
        TT: ["Zwei 23K-Kopien erkannt", "Leicht erhöhtes Typ-2-Diabetes-Risiko.", "hinweis"]
      },
      action: "Allgemeine Diabetes-Vorsorge: Bewegung, Gewicht, ballaststoffreiche Kost; HbA1c gelegentlich messen lassen.",
      sources: [["PubMed: GWAS zu Typ-2-Diabetes (PMID 17463248)", "https://pubmed.ncbi.nlm.nih.gov/17463248/"]]
    },
    {
      rsid: "rs4402960",
      alleles: ["G", "T"],
      gene: "IGF2BP2",
      topic: "Typ-2-Diabetes-Veranlagung (IGF2BP2)",
      category: "Blutzucker",
      evidence: "hoch für Populationen, niedrig individuell",
      scope: "IGF2BP2 beeinflusst die Insulinausschüttung. Der Einzeleffekt ist klein.",
      outcomes: {
        GG: ["Keine T-Kopie erkannt", "Für diese Variante ergibt sich kein erhöhtes genetisches Diabetesrisiko.", "neutral"],
        GT: ["Eine T-Kopie erkannt", "Leicht erhöhtes Typ-2-Diabetes-Risiko (im Mittel etwa 10 bis 15 Prozent).", "hinweis"],
        TT: ["Zwei T-Kopien erkannt", "Leicht erhöhtes Typ-2-Diabetes-Risiko.", "hinweis"]
      },
      action: "Allgemeine Diabetes-Vorsorge: Bewegung, Gewicht, ballaststoffreiche Kost; HbA1c gelegentlich messen lassen.",
      sources: [["PubMed: GWAS zu Typ-2-Diabetes (PMID 17463248)", "https://pubmed.ncbi.nlm.nih.gov/17463248/"]]
    },

    // ---------- Regelsatz 4: Herz & Gefäße ----------
    {
      rsid: "rs17367504",
      alleles: ["A", "G"],
      gene: "MTHFR / NPPB",
      topic: "Blutdruck (NPPA/NPPB-Region)",
      category: "Herz & Gefäße",
      evidence: "hoch für Populationen, niedrig individuell",
      scope: "Die Region beeinflusst natriuretische Hormone, die Salz ausscheiden und den Blutdruck senken. Das A-Allel ist die häufigere Ausprägung; der Effekt beträgt weniger als 1 mmHg pro Kopie.",
      outcomes: {
        AA: ["Zwei A-Kopien (häufigste Ausprägung)", "Im Mittel minimal höherer Blutdruck als bei Trägern des G-Allels.", "hinweis"],
        AG: ["Eine G-Kopie erkannt", "Das G-Allel ist im Mittel mit etwas niedrigerem Blutdruck verbunden.", "neutral"],
        GG: ["Zwei G-Kopien erkannt", "Das G-Allel ist im Mittel mit etwas niedrigerem Blutdruck verbunden.", "neutral"]
      },
      action: "Blutdruck regelmäßig messen lassen; salzarm essen, bewegen, Gewicht halten.",
      sources: [["PubMed: GWAS zum Blutdruck (PMID 27841878)", "https://pubmed.ncbi.nlm.nih.gov/27841878/"]]
    },

    // ---------- Regelsatz 4: Haut & Sonne ----------
    {
      rsid: "rs1805007",
      alleles: ["C", "T"],
      gene: "MC1R (R151C)",
      topic: "Sonnenempfindlichkeit und Hautkrebs (MC1R R151C)",
      category: "Haut & Sonne",
      evidence: "hoch",
      scope: "MC1R-Varianten führen zu hellerer, sonnenempfindlicher Haut, Sommersprossen und roten Haaren. Sie erhöhen das Melanomrisiko auch unabhängig vom Hauttyp.",
      outcomes: {
        CC: ["Keine R151C-Kopie erkannt", "Für diese Variante ergibt sich kein Hinweis auf erhöhte Sonnenempfindlichkeit.", "neutral"],
        CT: ["Eine R151C-Kopie erkannt", "Häufiger helle, sonnenempfindliche Haut und Sommersprossen; das Melanomrisiko ist im Mittel erhöht.", "hinweis"],
        TT: ["Zwei R151C-Kopien erkannt", "Sehr wahrscheinlich sehr helle, sonnenempfindliche Haut (oft rote Haare); das Melanomrisiko ist deutlich erhöht.", "auffaellig"]
      },
      action: "Sonnenbrand konsequent vermeiden (Schatten, Kleidung, Sonnencreme). Hautkrebs-Screening nutzen (ab 35 alle zwei Jahre Kassenleistung) und auffällige Muttermale zeigen.",
      sources: [["PubMed: Melanom-GWAS (PMID 32341527)", "https://pubmed.ncbi.nlm.nih.gov/32341527/"]]
    },
    {
      rsid: "rs1805008",
      alleles: ["C", "T"],
      gene: "MC1R (R160W)",
      topic: "Sonnenempfindlichkeit und Hautkrebs (MC1R R160W)",
      category: "Haut & Sonne",
      evidence: "hoch",
      scope: "Zweite häufige MC1R-Variante mit ähnlicher Wirkung wie R151C. Kopien beider Varianten addieren sich.",
      outcomes: {
        CC: ["Keine R160W-Kopie erkannt", "Für diese Variante ergibt sich kein Hinweis auf erhöhte Sonnenempfindlichkeit.", "neutral"],
        CT: ["Eine R160W-Kopie erkannt", "Häufiger helle, sonnenempfindliche Haut und Sommersprossen; das Melanomrisiko ist im Mittel erhöht.", "hinweis"],
        TT: ["Zwei R160W-Kopien erkannt", "Sehr wahrscheinlich sehr helle, sonnenempfindliche Haut; das Melanomrisiko ist deutlich erhöht.", "auffaellig"]
      },
      action: "Sonnenbrand konsequent vermeiden (Schatten, Kleidung, Sonnencreme). Hautkrebs-Screening nutzen (ab 35 alle zwei Jahre Kassenleistung) und auffällige Muttermale zeigen.",
      sources: [["PubMed: Melanom-GWAS (PMID 32341527)", "https://pubmed.ncbi.nlm.nih.gov/32341527/"]]
    },
    {
      rsid: "rs12203592",
      alleles: ["C", "T"],
      gene: "IRF4",
      topic: "Sonnenempfindlichkeit und Sommersprossen (IRF4)",
      category: "Haut & Sonne",
      evidence: "moderat bis hoch",
      scope: "IRF4 beeinflusst die Pigmentbildung. Das T-Allel ist mit Sommersprossen, Sonnenempfindlichkeit und schlechter Bräunung verbunden.",
      outcomes: {
        CC: ["Keine T-Kopie erkannt", "Für diese Variante ergibt sich kein Hinweis auf erhöhte Sonnenempfindlichkeit.", "neutral"],
        CT: ["Eine T-Kopie erkannt", "Häufiger Sommersprossen und Sonnenempfindlichkeit; die Haut bräunt oft schlechter.", "hinweis"],
        TT: ["Zwei T-Kopien erkannt", "Deutlich häufiger Sommersprossen und Sonnenempfindlichkeit.", "hinweis"]
      },
      action: "Sonnenbrand vermeiden und Hautkrebs-Screening nutzen.",
      sources: [["PubMed: GWAS zu Sommersprossen (PMID 20585627)", "https://pubmed.ncbi.nlm.nih.gov/20585627/"]]
    },

    // ---------- Regelsatz 4: Immunsystem ----------
    {
      rsid: "rs2476601",
      alleles: ["G", "A"],
      gene: "PTPN22 (R620W)",
      topic: "Neigung zu Autoimmunerkrankungen (PTPN22)",
      category: "Immunsystem",
      evidence: "hoch für Populationen, niedrig individuell",
      scope: "Die Variante erhöht das Risiko für mehrere Autoimmunerkrankungen, u. a. rheumatoide Arthritis, Typ-1-Diabetes und Hashimoto-Schilddrüsenentzündung. Die absoluten Risiken bleiben meist niedrig.",
      outcomes: {
        GG: ["Keine 620W-Kopie erkannt", "Für diese Variante ergibt sich kein erhöhtes genetisches Autoimmunrisiko.", "neutral"],
        AG: ["Eine 620W-Kopie erkannt", "Das relative Risiko für mehrere Autoimmunerkrankungen ist im Mittel etwa 1,5- bis 2-fach erhöht.", "hinweis"],
        AA: ["Zwei 620W-Kopien erkannt", "Das relative Risiko für mehrere Autoimmunerkrankungen ist deutlich erhöht.", "auffaellig"]
      },
      action: "Nicht rauchen (stärkster vermeidbarer Faktor für rheumatoide Arthritis). Bei Gelenkschwellungen, Morgensteifigkeit oder Schilddrüsenbeschwerden früh ärztlich abklären lassen.",
      sources: [["PubMed: PTPN22 und rheumatoide Arthritis (PMID 24390342)", "https://pubmed.ncbi.nlm.nih.gov/24390342/"]]
    },
    {
      rsid: "rs2066844",
      alleles: ["C", "T"],
      gene: "NOD2 (R702W)",
      topic: "Morbus-Crohn-Veranlagung (NOD2)",
      category: "Immunsystem",
      evidence: "hoch",
      scope: "NOD2 ist der wichtigste Risiko-Genort für Morbus Crohn. Geprüft wird nur R702W; die ebenfalls häufige Variante 1007fs liegt in Rohdaten meist nicht als rsID vor.",
      outcomes: {
        CC: ["Keine R702W-Kopie erkannt", "Für diese Variante ergibt sich kein erhöhtes genetisches Crohn-Risiko.", "neutral"],
        CT: ["Eine R702W-Kopie erkannt", "Das relative Risiko für Morbus Crohn ist im Mittel etwa 2-fach erhöht; die allermeisten Träger erkranken nicht.", "hinweis"],
        TT: ["Zwei R702W-Kopien erkannt", "Das relative Risiko für Morbus Crohn ist deutlich erhöht.", "auffaellig"]
      },
      action: "Nicht rauchen – Rauchen erhöht das Crohn-Risiko und verschlechtert den Verlauf. Bei anhaltendem Durchfall, Bauchschmerzen oder Gewichtsverlust ärztlich abklären lassen.",
      sources: [["PubMed-Suche: NOD2 R702W Morbus Crohn", "https://pubmed.ncbi.nlm.nih.gov/?term=NOD2+R702W+Crohn+disease"]]
    },
    {
      rsid: "rs11209026",
      alleles: ["G", "A"],
      gene: "IL23R (R381Q)",
      topic: "Schutzvariante bei chronischen Entzündungen (IL23R)",
      category: "Immunsystem",
      evidence: "hoch",
      scope: "Das seltene A-Allel schwächt den IL-23-Signalweg und schützt vor Morbus Crohn, Colitis ulcerosa, Schuppenflechte und Morbus Bechterew. Sein Fehlen ist der Normalfall.",
      outcomes: {
        GG: ["Keine Schutzvariante erkannt", "Normalfall mit durchschnittlichem Risiko.", "neutral"],
        AG: ["Eine Schutzkopie erkannt", "Im Mittel deutlich geringeres Risiko für chronisch-entzündliche Darmerkrankungen und Schuppenflechte.", "neutral"],
        AA: ["Zwei Schutzkopien erkannt", "Sehr selten; im Mittel deutlich geringeres Risiko für mehrere chronische Entzündungen.", "neutral"]
      },
      action: "Rein informativ.",
      sources: [["PubMed: GWAS zu entzündlichen Darmerkrankungen (PMID 23128233)", "https://pubmed.ncbi.nlm.nih.gov/23128233/"]]
    },
    {
      rsid: "rs4349859",
      alleles: ["G", "A"],
      gene: "HLA-B27 (Markervariante)",
      topic: "HLA-B27 (Morbus Bechterew)",
      category: "Immunsystem",
      evidence: "hoch für Markerfunktion in Europa; keine Diagnose",
      scope: "rs4349859 markiert HLA-B27 bei europäischer Abstammung recht zuverlässig. Etwa 8 Prozent der Europäer tragen HLA-B27, aber nur ein kleiner Teil entwickelt Morbus Bechterew oder Regenbogenhautentzündung.",
      outcomes: {
        GG: ["Kein HLA-B27-Marker erkannt", "HLA-B27 ist damit unwahrscheinlich.", "neutral"],
        AG: ["HLA-B27-Marker erkannt", "Hinweis auf HLA-B27. Das relative Risiko für Morbus Bechterew und akute Regenbogenhautentzündung ist deutlich erhöht, die meisten Träger bleiben gesund.", "hinweis"],
        AA: ["Zwei HLA-B27-Marker erkannt", "Hinweis auf zwei HLA-B27-Kopien; die meisten Träger bleiben gesund.", "hinweis"]
      },
      action: "Bei Rückenschmerzen über mehr als drei Monate, die nachts oder in Ruhe auftreten und sich bei Bewegung bessern, oder bei schmerzhaft geröteten Augen ärztlich abklären lassen und den Befund erwähnen.",
      sources: [["PubMed: GWAS zu Morbus Bechterew (PMID 21743469)", "https://pubmed.ncbi.nlm.nih.gov/21743469/"]]
    },
    {
      rsid: "rs3135388",
      alleles: ["G", "A"],
      gene: "HLA-DRB1*15:01 (Markervariante)",
      topic: "Multiple-Sklerose-Veranlagung (HLA-DRB1*15:01)",
      category: "Immunsystem",
      evidence: "hoch für Populationen, niedrig individuell",
      scope: "HLA-DRB1*15:01 ist der stärkste genetische Risikofaktor für Multiple Sklerose. Weil MS selten ist, bleibt das absolute Risiko auch bei Trägern niedrig (unter etwa 1 Prozent). Vitamin-D-Mangel, Rauchen und Übergewicht in der Jugend sind beeinflussbare Faktoren.",
      outcomes: {
        GG: ["Kein DRB1*15:01-Marker erkannt", "Für diese Variante ergibt sich kein erhöhtes genetisches MS-Risiko.", "neutral"],
        AG: ["Ein DRB1*15:01-Marker erkannt", "Das relative MS-Risiko ist im Mittel etwa 3-fach erhöht; das absolute Risiko bleibt niedrig.", "hinweis"],
        AA: ["Zwei DRB1*15:01-Marker erkannt", "Das relative MS-Risiko ist deutlich erhöht; das absolute Risiko bleibt niedrig.", "hinweis"]
      },
      action: "Nicht rauchen und Vitamin-D-Mangel vermeiden. Bei neurologischen Symptomen wie Sehstörungen, Taubheitsgefühlen oder Gangunsicherheit zügig ärztlich abklären lassen.",
      sources: [["PubMed: GWAS zu Multipler Sklerose (PMID 17660530)", "https://pubmed.ncbi.nlm.nih.gov/17660530/"]]
    },

    // ---------- Regelsatz 4: Verdauung (Darmkrebs) ----------
    {
      rsid: "rs6983267",
      alleles: ["G", "T"],
      gene: "8q24 (MYC-Region)",
      topic: "Darmkrebs-Veranlagung (8q24)",
      category: "Krebsvorsorge",
      evidence: "hoch für Populationen, niedrig individuell",
      scope: "Das G-Allel ist die häufigere Ausprägung und erhöht das Darmkrebsrisiko im Mittel nur leicht (etwa 15 bis 20 Prozent pro Kopie). Ernährung, Bewegung und Vorsorge wiegen deutlich schwerer.",
      outcomes: {
        TT: ["Keine G-Kopie erkannt", "Für diese Variante ergibt sich kein erhöhtes genetisches Darmkrebsrisiko.", "neutral"],
        GT: ["Eine G-Kopie erkannt", "Leicht erhöhtes relatives Darmkrebsrisiko.", "neutral"],
        GG: ["Zwei G-Kopien erkannt", "Leicht erhöhtes relatives Darmkrebsrisiko gegenüber T-Trägern.", "hinweis"]
      },
      action: "Darmkrebsvorsorge ab 50 nutzen (Stuhltest oder Darmspiegelung), bei familiärer Belastung früher.",
      sources: [["PubMed: GWAS zu Darmkrebs (PMID 31089142)", "https://pubmed.ncbi.nlm.nih.gov/31089142/"]]
    },

    // ---------- Regelsatz 4: Medikamente ----------
    {
      rsid: "rs1142345",
      alleles: ["T", "C"],
      gene: "TPMT (*3C)",
      topic: "Verträglichkeit von Thiopurinen (Azathioprin, Mercaptopurin)",
      category: "Medikamente",
      evidence: "hoch (CPIC-Leitlinien)",
      scope: "TPMT baut Thiopurine ab, die bei Autoimmunerkrankungen, chronisch-entzündlichen Darmerkrankungen und Leukämie eingesetzt werden. Geprüft wird *3C, das auch Teil von *3A ist. Vor einer Therapie wird ohnehin getestet.",
      outcomes: {
        TT: ["Keine *3C-Kopie erkannt", "Für diese Variante wurde nichts gefunden. Andere TPMT-Varianten werden nicht geprüft.", "neutral"],
        CT: ["Eine *3C-Kopie erkannt", "Wahrscheinlich verminderte TPMT-Aktivität: Thiopurine können stärkere Nebenwirkungen auf das Blutbild haben; Leitlinien empfehlen niedrigere Startdosen.", "auffaellig"],
        CC: ["Zwei *3C-Kopien erkannt", "Wahrscheinlich fehlende TPMT-Aktivität: übliche Thiopurin-Dosen können lebensbedrohlich sein.", "klinisch"]
      },
      action: "Befund in den Medikationsplan aufnehmen und vor einer Therapie mit Azathioprin oder Mercaptopurin ansprechen.",
      sources: [["CPIC: Pharmakogenetische Leitlinien", "https://cpicpgx.org/guidelines/"]]
    },
    {
      rsid: "rs2395029",
      alleles: ["T", "G"],
      gene: "HLA-B*57:01 (Markervariante)",
      topic: "Abacavir-Überempfindlichkeit (HLA-B*57:01)",
      category: "Medikamente",
      evidence: "hoch für Markerfunktion in Europa; Bestätigung nötig",
      scope: "HLA-B*57:01 verursacht eine gefährliche Überempfindlichkeit gegen das HIV-Medikament Abacavir. Vor der Verordnung wird ohnehin getestet; die Markervariante ist nur eine Näherung.",
      outcomes: {
        TT: ["Kein HLA-B*57:01-Marker erkannt", "HLA-B*57:01 ist damit unwahrscheinlich.", "neutral"],
        GT: ["HLA-B*57:01-Marker erkannt", "Hinweis auf HLA-B*57:01: Abacavir sollte nicht eingesetzt werden. Für andere Medikamente ist der Befund kaum relevant.", "auffaellig"],
        GG: ["Zwei HLA-B*57:01-Marker erkannt", "Hinweis auf HLA-B*57:01: Abacavir sollte nicht eingesetzt werden.", "auffaellig"]
      },
      action: "Befund in den Medikationsplan aufnehmen; nur relevant, falls je eine HIV-Therapie mit Abacavir erwogen wird.",
      sources: [["CPIC: Pharmakogenetische Leitlinien", "https://cpicpgx.org/guidelines/"]]
    },

    // ---------- Regelsatz 5: Krebsvorsorge ----------
    {
      rsid: "rs2981582",
      alleles: ["G", "A"],
      gene: "FGFR2",
      topic: "Brustkrebs-Veranlagung (FGFR2)",
      category: "Krebsvorsorge",
      evidence: "hoch für Populationen, niedrig individuell",
      scope: "FGFR2 ist der am stärksten belegte häufige Genort für Brustkrebs, vor allem für hormonabhängige Tumoren. Häufige Varianten verschieben das Risiko nur wenig. Familiäre Häufung und seltene Hochrisiko-Gene (z. B. BRCA1/2) werden nicht erfasst – ein unauffälliger Befund entlastet nicht.",
      outcomes: {
        GG: ["Keine A-Kopie erkannt", "Für diese Variante ergibt sich kein erhöhtes genetisches Risiko für Brustkrebs.", "neutral"],
        AG: ["Eine A-Kopie erkannt", "Das A-Allel erhöht das relative Risiko für Brustkrebs im Mittel leicht (etwa 20 bis 25 Prozent pro Kopie).", "neutral"],
        AA: ["Zwei A-Kopien erkannt", "Das A-Allel erhöht das relative Risiko für Brustkrebs im Mittel leicht (etwa 20 bis 25 Prozent pro Kopie).", "hinweis"]
      },
      action: "Brustkrebs-Früherkennung nutzen (ärztliche Tastuntersuchung ab 30, Mammographie-Screening von 50 bis 75). Bei mehreren Erkrankungen in der Familie eine genetische Beratung ansprechen.",
      sources: [["PubMed: GWAS zu Brustkrebs (PMID 17529967)", "https://pubmed.ncbi.nlm.nih.gov/17529967/"]]
    },
    {
      rsid: "rs3803662",
      alleles: ["G", "A"],
      gene: "TOX3",
      topic: "Brustkrebs-Veranlagung (TOX3)",
      category: "Krebsvorsorge",
      evidence: "hoch für Populationen, niedrig individuell",
      scope: "Häufige Varianten verschieben das Risiko nur wenig. Familiäre Häufung und seltene Hochrisiko-Gene (z. B. BRCA1/2) werden nicht erfasst – ein unauffälliger Befund entlastet nicht.",
      outcomes: {
        GG: ["Keine A-Kopie erkannt", "Für diese Variante ergibt sich kein erhöhtes genetisches Risiko für Brustkrebs.", "neutral"],
        AG: ["Eine A-Kopie erkannt", "Das A-Allel erhöht das relative Risiko für Brustkrebs im Mittel leicht (etwa 20 Prozent pro Kopie).", "neutral"],
        AA: ["Zwei A-Kopien erkannt", "Das A-Allel erhöht das relative Risiko für Brustkrebs im Mittel leicht (etwa 20 Prozent pro Kopie).", "hinweis"]
      },
      action: "Brustkrebs-Früherkennung nutzen (ärztliche Tastuntersuchung ab 30, Mammographie-Screening von 50 bis 75). Bei mehreren Erkrankungen in der Familie eine genetische Beratung ansprechen.",
      sources: [["PubMed: GWAS zu Brustkrebs (PMID 23535729)", "https://pubmed.ncbi.nlm.nih.gov/23535729/"]]
    },
    {
      rsid: "rs889312",
      alleles: ["A", "C"],
      gene: "MAP3K1",
      topic: "Brustkrebs-Veranlagung (MAP3K1)",
      category: "Krebsvorsorge",
      evidence: "hoch für Populationen, niedrig individuell",
      scope: "Häufige Varianten verschieben das Risiko nur wenig. Familiäre Häufung und seltene Hochrisiko-Gene (z. B. BRCA1/2) werden nicht erfasst – ein unauffälliger Befund entlastet nicht.",
      outcomes: {
        AA: ["Keine C-Kopie erkannt", "Für diese Variante ergibt sich kein erhöhtes genetisches Risiko für Brustkrebs.", "neutral"],
        AC: ["Eine C-Kopie erkannt", "Das C-Allel erhöht das relative Risiko für Brustkrebs im Mittel leicht (etwa 10 bis 15 Prozent pro Kopie).", "neutral"],
        CC: ["Zwei C-Kopien erkannt", "Das C-Allel erhöht das relative Risiko für Brustkrebs im Mittel leicht (etwa 10 bis 15 Prozent pro Kopie).", "hinweis"]
      },
      action: "Brustkrebs-Früherkennung nutzen (ärztliche Tastuntersuchung ab 30, Mammographie-Screening von 50 bis 75). Bei mehreren Erkrankungen in der Familie eine genetische Beratung ansprechen.",
      sources: [["PubMed: GWAS zu Brustkrebs (PMID 23535729)", "https://pubmed.ncbi.nlm.nih.gov/23535729/"]]
    },
    {
      rsid: "rs13387042",
      alleles: ["G", "A"],
      gene: "2q35",
      topic: "Brustkrebs-Veranlagung (2q35)",
      category: "Krebsvorsorge",
      evidence: "hoch für Populationen, niedrig individuell",
      scope: "Das A-Allel ist etwa so häufig wie das G-Allel. Häufige Varianten verschieben das Risiko nur wenig. Familiäre Häufung und seltene Hochrisiko-Gene (z. B. BRCA1/2) werden nicht erfasst – ein unauffälliger Befund entlastet nicht.",
      outcomes: {
        GG: ["Keine A-Kopie erkannt", "Für diese Variante ergibt sich kein erhöhtes genetisches Risiko für Brustkrebs.", "neutral"],
        AG: ["Eine A-Kopie erkannt", "Das A-Allel erhöht das relative Risiko für Brustkrebs im Mittel leicht (etwa 10 bis 15 Prozent pro Kopie).", "neutral"],
        AA: ["Zwei A-Kopien erkannt", "Das A-Allel erhöht das relative Risiko für Brustkrebs im Mittel leicht (etwa 10 bis 15 Prozent pro Kopie).", "hinweis"]
      },
      action: "Brustkrebs-Früherkennung nutzen (ärztliche Tastuntersuchung ab 30, Mammographie-Screening von 50 bis 75). Bei mehreren Erkrankungen in der Familie eine genetische Beratung ansprechen.",
      sources: [["PubMed: GWAS zu Brustkrebs (PMID 23535729)", "https://pubmed.ncbi.nlm.nih.gov/23535729/"]]
    },
    {
      rsid: "rs1447295",
      sex: "male",
      alleles: ["C", "A"],
      gene: "8q24 (Region 1)",
      topic: "Prostatakrebs-Veranlagung (8q24)",
      category: "Krebsvorsorge",
      evidence: "hoch für Populationen, niedrig individuell",
      scope: "Betrifft nur Männer. Häufige Varianten verschieben das Risiko nur wenig. Familiäre Häufung und seltene Hochrisiko-Gene (z. B. BRCA1/2) werden nicht erfasst – ein unauffälliger Befund entlastet nicht.",
      outcomes: {
        CC: ["Keine A-Kopie erkannt", "Für diese Variante ergibt sich kein erhöhtes genetisches Risiko für Prostatakrebs.", "neutral"],
        AC: ["Eine A-Kopie erkannt", "Das A-Allel erhöht das relative Risiko für Prostatakrebs im Mittel mäßig (etwa 40 bis 50 Prozent pro Kopie).", "hinweis"],
        AA: ["Zwei A-Kopien erkannt", "Das A-Allel erhöht das relative Risiko für Prostatakrebs im Mittel mäßig (etwa 40 bis 50 Prozent pro Kopie).", "hinweis"]
      },
      action: "Ab 45 die Prostata-Früherkennung ärztlich besprechen, einschließlich Nutzen und Grenzen des PSA-Tests; bei betroffenem Vater oder Bruder früher.",
      sources: [["PubMed: GWAS zu Prostatakrebs (PMID 17401366)", "https://pubmed.ncbi.nlm.nih.gov/17401366/"]]
    },
    {
      rsid: "rs4430796",
      sex: "male",
      alleles: ["G", "A"],
      gene: "HNF1B",
      topic: "Prostatakrebs-Veranlagung (HNF1B)",
      category: "Krebsvorsorge",
      evidence: "hoch für Populationen, niedrig individuell",
      scope: "Betrifft nur Männer. Dasselbe A-Allel ist mit einem leicht geringeren Typ-2-Diabetes-Risiko verbunden. Häufige Varianten verschieben das Risiko nur wenig. Familiäre Häufung und seltene Hochrisiko-Gene (z. B. BRCA1/2) werden nicht erfasst – ein unauffälliger Befund entlastet nicht.",
      outcomes: {
        GG: ["Keine A-Kopie erkannt", "Für diese Variante ergibt sich kein erhöhtes genetisches Risiko für Prostatakrebs.", "neutral"],
        AG: ["Eine A-Kopie erkannt", "Das A-Allel erhöht das relative Risiko für Prostatakrebs im Mittel leicht (etwa 20 Prozent pro Kopie).", "neutral"],
        AA: ["Zwei A-Kopien erkannt", "Das A-Allel erhöht das relative Risiko für Prostatakrebs im Mittel leicht (etwa 20 Prozent pro Kopie).", "hinweis"]
      },
      action: "Ab 45 die Prostata-Früherkennung ärztlich besprechen, einschließlich Nutzen und Grenzen des PSA-Tests; bei betroffenem Vater oder Bruder früher.",
      sources: [["PubMed: GWAS zu Prostatakrebs (PMID 17603485)", "https://pubmed.ncbi.nlm.nih.gov/17603485/"]]
    },
    {
      rsid: "rs10993994",
      sex: "male",
      alleles: ["C", "T"],
      gene: "MSMB",
      topic: "Prostatakrebs-Veranlagung (MSMB)",
      category: "Krebsvorsorge",
      evidence: "hoch für Populationen, niedrig individuell",
      scope: "Betrifft nur Männer. Häufige Varianten verschieben das Risiko nur wenig. Familiäre Häufung und seltene Hochrisiko-Gene (z. B. BRCA1/2) werden nicht erfasst – ein unauffälliger Befund entlastet nicht.",
      outcomes: {
        CC: ["Keine T-Kopie erkannt", "Für diese Variante ergibt sich kein erhöhtes genetisches Risiko für Prostatakrebs.", "neutral"],
        CT: ["Eine T-Kopie erkannt", "Das T-Allel erhöht das relative Risiko für Prostatakrebs im Mittel leicht (etwa 20 bis 25 Prozent pro Kopie).", "neutral"],
        TT: ["Zwei T-Kopien erkannt", "Das T-Allel erhöht das relative Risiko für Prostatakrebs im Mittel leicht (etwa 20 bis 25 Prozent pro Kopie).", "hinweis"]
      },
      action: "Ab 45 die Prostata-Früherkennung ärztlich besprechen, einschließlich Nutzen und Grenzen des PSA-Tests; bei betroffenem Vater oder Bruder früher.",
      sources: [["PubMed: GWAS zu Prostatakrebs (PMID 29892016)", "https://pubmed.ncbi.nlm.nih.gov/29892016/"]]
    },
    {
      rsid: "rs1859962",
      sex: "male",
      alleles: ["T", "G"],
      gene: "17q24",
      topic: "Prostatakrebs-Veranlagung (17q24)",
      category: "Krebsvorsorge",
      evidence: "hoch für Populationen, niedrig individuell",
      scope: "Betrifft nur Männer. Häufige Varianten verschieben das Risiko nur wenig. Familiäre Häufung und seltene Hochrisiko-Gene (z. B. BRCA1/2) werden nicht erfasst – ein unauffälliger Befund entlastet nicht.",
      outcomes: {
        TT: ["Keine G-Kopie erkannt", "Für diese Variante ergibt sich kein erhöhtes genetisches Risiko für Prostatakrebs.", "neutral"],
        GT: ["Eine G-Kopie erkannt", "Das G-Allel erhöht das relative Risiko für Prostatakrebs im Mittel leicht (etwa 15 bis 20 Prozent pro Kopie).", "neutral"],
        GG: ["Zwei G-Kopien erkannt", "Das G-Allel erhöht das relative Risiko für Prostatakrebs im Mittel leicht (etwa 15 bis 20 Prozent pro Kopie).", "hinweis"]
      },
      action: "Ab 45 die Prostata-Früherkennung ärztlich besprechen, einschließlich Nutzen und Grenzen des PSA-Tests; bei betroffenem Vater oder Bruder früher.",
      sources: [["PubMed: GWAS zu Prostatakrebs (PMID 17603485)", "https://pubmed.ncbi.nlm.nih.gov/17603485/"]]
    },
    {
      rsid: "rs4939827",
      alleles: ["C", "T"],
      gene: "SMAD7",
      topic: "Darmkrebs-Veranlagung (SMAD7)",
      category: "Krebsvorsorge",
      evidence: "hoch für Populationen, niedrig individuell",
      scope: "Häufige Varianten verschieben das Risiko nur wenig. Familiäre Häufung und seltene Hochrisiko-Gene (z. B. BRCA1/2) werden nicht erfasst – ein unauffälliger Befund entlastet nicht.",
      outcomes: {
        CC: ["Keine T-Kopie erkannt", "Für diese Variante ergibt sich kein erhöhtes genetisches Risiko für Darmkrebs.", "neutral"],
        CT: ["Eine T-Kopie erkannt", "Das T-Allel erhöht das relative Risiko für Darmkrebs im Mittel leicht (etwa 15 bis 20 Prozent pro Kopie).", "neutral"],
        TT: ["Zwei T-Kopien erkannt", "Das T-Allel erhöht das relative Risiko für Darmkrebs im Mittel leicht (etwa 15 bis 20 Prozent pro Kopie).", "hinweis"]
      },
      action: "Darmkrebsvorsorge ab 50 nutzen (Stuhltest oder Darmspiegelung), bei familiärer Belastung früher.",
      sources: [["PubMed: GWAS zu Darmkrebs (PMID 18372901)", "https://pubmed.ncbi.nlm.nih.gov/18372901/"]]
    },
    {
      rsid: "rs3802842",
      alleles: ["A", "C"],
      gene: "11q23",
      topic: "Darmkrebs-Veranlagung (11q23)",
      category: "Krebsvorsorge",
      evidence: "hoch für Populationen, niedrig individuell",
      scope: "Häufige Varianten verschieben das Risiko nur wenig. Familiäre Häufung und seltene Hochrisiko-Gene (z. B. BRCA1/2) werden nicht erfasst – ein unauffälliger Befund entlastet nicht.",
      outcomes: {
        AA: ["Keine C-Kopie erkannt", "Für diese Variante ergibt sich kein erhöhtes genetisches Risiko für Darmkrebs.", "neutral"],
        AC: ["Eine C-Kopie erkannt", "Das C-Allel erhöht das relative Risiko für Darmkrebs im Mittel leicht (etwa 10 Prozent pro Kopie).", "neutral"],
        CC: ["Zwei C-Kopien erkannt", "Das C-Allel erhöht das relative Risiko für Darmkrebs im Mittel leicht (etwa 10 Prozent pro Kopie).", "hinweis"]
      },
      action: "Darmkrebsvorsorge ab 50 nutzen (Stuhltest oder Darmspiegelung), bei familiärer Belastung früher.",
      sources: [["PubMed: GWAS zu Darmkrebs (PMID 18372901)", "https://pubmed.ncbi.nlm.nih.gov/18372901/"]]
    },
    {
      rsid: "rs2736100",
      alleles: ["A", "C"],
      gene: "TERT",
      topic: "Lungenkrebs-Veranlagung (TERT)",
      category: "Krebsvorsorge",
      evidence: "hoch für Populationen, niedrig individuell",
      scope: "TERT steuert die Telomerlänge. Der Effekt ist auch bei Nichtrauchern belegt; Rauchen bleibt mit großem Abstand der wichtigste Faktor. Häufige Varianten verschieben das Risiko nur wenig. Familiäre Häufung und seltene Hochrisiko-Gene (z. B. BRCA1/2) werden nicht erfasst – ein unauffälliger Befund entlastet nicht.",
      outcomes: {
        AA: ["Keine C-Kopie erkannt", "Für diese Variante ergibt sich kein erhöhtes genetisches Risiko für Lungenkrebs, vor allem Adenokarzinome.", "neutral"],
        AC: ["Eine C-Kopie erkannt", "Das C-Allel erhöht das relative Risiko für Lungenkrebs, vor allem Adenokarzinome im Mittel leicht (etwa 15 bis 25 Prozent pro Kopie).", "neutral"],
        CC: ["Zwei C-Kopien erkannt", "Das C-Allel erhöht das relative Risiko für Lungenkrebs, vor allem Adenokarzinome im Mittel leicht (etwa 15 bis 25 Prozent pro Kopie).", "hinweis"]
      },
      action: "Nicht rauchen und Passivrauch meiden. Anhaltenden Husten über mehrere Wochen ärztlich abklären lassen.",
      sources: [["PubMed: GWAS zu Lungenkrebs (PMID 21725308)", "https://pubmed.ncbi.nlm.nih.gov/21725308/"]]
    },
    {
      rsid: "rs7023329",
      alleles: ["G", "A"],
      gene: "MTAP / CDKN2A",
      topic: "Melanom-Veranlagung (CDKN2A-Region)",
      category: "Krebsvorsorge",
      evidence: "hoch für Populationen, niedrig individuell",
      scope: "Die Region beeinflusst auch die Zahl der Muttermale. Häufige Varianten verschieben das Risiko nur wenig. Familiäre Häufung und seltene Hochrisiko-Gene (z. B. BRCA1/2) werden nicht erfasst – ein unauffälliger Befund entlastet nicht.",
      outcomes: {
        GG: ["Keine A-Kopie erkannt", "Für diese Variante ergibt sich kein erhöhtes genetisches Risiko für schwarzen Hautkrebs (Melanom).", "neutral"],
        AG: ["Eine A-Kopie erkannt", "Das A-Allel erhöht das relative Risiko für schwarzen Hautkrebs (Melanom) im Mittel leicht (etwa 15 bis 20 Prozent pro Kopie).", "neutral"],
        AA: ["Zwei A-Kopien erkannt", "Das A-Allel erhöht das relative Risiko für schwarzen Hautkrebs (Melanom) im Mittel leicht (etwa 15 bis 20 Prozent pro Kopie).", "hinweis"]
      },
      action: "Sonnenbrand vermeiden und das Hautkrebs-Screening nutzen (ab 35 alle zwei Jahre Kassenleistung); neue oder veränderte Muttermale zeigen.",
      sources: [["PubMed: GWAS zu Melanom (PMID 19578364)", "https://pubmed.ncbi.nlm.nih.gov/19578364/"]]
    },
    {
      rsid: "rs1126809",
      alleles: ["G", "A"],
      gene: "TYR (R402Q)",
      topic: "Hautkrebs-Veranlagung (TYR)",
      category: "Krebsvorsorge",
      evidence: "hoch für Populationen, niedrig individuell",
      scope: "TYR bildet das Pigment Melanin; die Variante geht mit hellerer, sonnenempfindlicherer Haut einher. Häufige Varianten verschieben das Risiko nur wenig. Familiäre Häufung und seltene Hochrisiko-Gene (z. B. BRCA1/2) werden nicht erfasst – ein unauffälliger Befund entlastet nicht.",
      outcomes: {
        GG: ["Keine A-Kopie erkannt", "Für diese Variante ergibt sich kein erhöhtes genetisches Risiko für Melanom und hellen Hautkrebs.", "neutral"],
        AG: ["Eine A-Kopie erkannt", "Das A-Allel erhöht das relative Risiko für Melanom und hellen Hautkrebs im Mittel leicht (etwa 20 bis 30 Prozent pro Kopie).", "hinweis"],
        AA: ["Zwei A-Kopien erkannt", "Das A-Allel erhöht das relative Risiko für Melanom und hellen Hautkrebs im Mittel leicht (etwa 20 bis 30 Prozent pro Kopie).", "hinweis"]
      },
      action: "Sonnenbrand vermeiden und das Hautkrebs-Screening nutzen (ab 35 alle zwei Jahre Kassenleistung); neue oder veränderte Muttermale zeigen.",
      sources: [["PubMed: GWAS zu Melanom (PMID 32341527)", "https://pubmed.ncbi.nlm.nih.gov/32341527/"]]
    },
    {
      rsid: "rs965513",
      alleles: ["G", "A"],
      gene: "FOXE1",
      topic: "Schilddrüsenkrebs-Veranlagung (FOXE1)",
      category: "Krebsvorsorge",
      evidence: "hoch für Populationen, niedrig individuell",
      scope: "Schilddrüsenkrebs ist selten und meist gut behandelbar; das absolute Risiko bleibt auch mit zwei Kopien niedrig. Häufige Varianten verschieben das Risiko nur wenig. Familiäre Häufung und seltene Hochrisiko-Gene (z. B. BRCA1/2) werden nicht erfasst – ein unauffälliger Befund entlastet nicht.",
      outcomes: {
        GG: ["Keine A-Kopie erkannt", "Für diese Variante ergibt sich kein erhöhtes genetisches Risiko für Schilddrüsenkrebs.", "neutral"],
        AG: ["Eine A-Kopie erkannt", "Das A-Allel erhöht das relative Risiko für Schilddrüsenkrebs im Mittel spürbar (etwa 70 Prozent pro Kopie).", "hinweis"],
        AA: ["Zwei A-Kopien erkannt", "Das A-Allel erhöht das relative Risiko für Schilddrüsenkrebs im Mittel spürbar (etwa 70 Prozent pro Kopie).", "hinweis"]
      },
      action: "Tastbare Knoten am Hals, anhaltende Heiserkeit oder Schluckbeschwerden ärztlich abklären lassen. Kein Anlass für Untersuchungen ohne Beschwerden.",
      sources: [["PubMed: GWAS zu Schilddrüsenkrebs (PMID 19198613)", "https://pubmed.ncbi.nlm.nih.gov/19198613/"]]
    },
    {
      rsid: "rs505922",
      alleles: ["T", "C"],
      gene: "ABO",
      topic: "Blutgruppe und Bauchspeicheldrüsenkrebs (ABO)",
      category: "Krebsvorsorge",
      evidence: "hoch für Populationen, niedrig individuell",
      scope: "Das C-Allel zeigt eine Blutgruppe ungleich 0 an (A, B oder AB) und ist sehr häufig. TT spricht für Blutgruppe 0. Häufige Varianten verschieben das Risiko nur wenig. Familiäre Häufung und seltene Hochrisiko-Gene (z. B. BRCA1/2) werden nicht erfasst – ein unauffälliger Befund entlastet nicht.",
      outcomes: {
        TT: ["Keine C-Kopie erkannt", "Für diese Variante ergibt sich kein erhöhtes genetisches Risiko für Bauchspeicheldrüsenkrebs und Thrombosen.", "neutral"],
        CT: ["Eine C-Kopie erkannt", "Das C-Allel erhöht das relative Risiko für Bauchspeicheldrüsenkrebs und Thrombosen im Mittel leicht (etwa 20 Prozent pro Kopie).", "neutral"],
        CC: ["Zwei C-Kopien erkannt", "Das C-Allel erhöht das relative Risiko für Bauchspeicheldrüsenkrebs und Thrombosen im Mittel leicht (etwa 20 Prozent pro Kopie).", "neutral"]
      },
      action: "Nicht rauchen, Normalgewicht halten und Alkohol begrenzen – das sind die beeinflussbaren Faktoren für Bauchspeicheldrüsenkrebs.",
      sources: [["PubMed: GWAS zu Bauchspeicheldrüsenkrebs (PMID 19648918)", "https://pubmed.ncbi.nlm.nih.gov/19648918/"]]
    },
    {
      rsid: "rs2294008",
      alleles: ["C", "T"],
      gene: "PSCA",
      topic: "Magen- und Blasenkrebs-Veranlagung (PSCA)",
      category: "Krebsvorsorge",
      evidence: "hoch für Populationen, niedrig individuell",
      scope: "Für Magenkrebs ist eine Infektion mit Helicobacter pylori der wichtigste behandelbare Faktor. Häufige Varianten verschieben das Risiko nur wenig. Familiäre Häufung und seltene Hochrisiko-Gene (z. B. BRCA1/2) werden nicht erfasst – ein unauffälliger Befund entlastet nicht.",
      outcomes: {
        CC: ["Keine T-Kopie erkannt", "Für diese Variante ergibt sich kein erhöhtes genetisches Risiko für Magenkrebs (vor allem den diffusen Typ) und Blasenkrebs.", "neutral"],
        CT: ["Eine T-Kopie erkannt", "Das T-Allel erhöht das relative Risiko für Magenkrebs (vor allem den diffusen Typ) und Blasenkrebs im Mittel leicht (etwa 15 bis 40 Prozent pro Kopie, je nach Krebsart).", "neutral"],
        TT: ["Zwei T-Kopien erkannt", "Das T-Allel erhöht das relative Risiko für Magenkrebs (vor allem den diffusen Typ) und Blasenkrebs im Mittel leicht (etwa 15 bis 40 Prozent pro Kopie, je nach Krebsart).", "hinweis"]
      },
      action: "Bei anhaltenden Magenbeschwerden auf Helicobacter pylori testen lassen. Nicht rauchen.",
      sources: [["PubMed: GWAS zu Magenkrebs (PMID 30281874)", "https://pubmed.ncbi.nlm.nih.gov/30281874/"]]
    },
    {
      rsid: "rs1495741",
      alleles: ["G", "A"],
      gene: "NAT2 (Markervariante)",
      topic: "Langsame Acetylierung und Blasenkrebs (NAT2)",
      category: "Krebsvorsorge",
      evidence: "hoch für Populationen, niedrig individuell",
      scope: "Zwei A-Kopien zeigen einen „langsamen Acetylierer“ an (etwa die Hälfte der Europäer): Bestimmte Schadstoffe aus Tabakrauch und einige Medikamente (z. B. Isoniazid) werden langsamer entgiftet. Häufige Varianten verschieben das Risiko nur wenig. Familiäre Häufung und seltene Hochrisiko-Gene (z. B. BRCA1/2) werden nicht erfasst – ein unauffälliger Befund entlastet nicht.",
      outcomes: {
        GG: ["Keine A-Kopie erkannt", "Für diese Variante ergibt sich kein erhöhtes genetisches Risiko für Blasenkrebs, vor allem bei Rauchern.", "neutral"],
        AG: ["Eine A-Kopie erkannt", "Das A-Allel erhöht das relative Risiko für Blasenkrebs, vor allem bei Rauchern im Mittel leicht (bei zwei Kopien etwa 15 bis 40 Prozent).", "neutral"],
        AA: ["Zwei A-Kopien erkannt", "Das A-Allel erhöht das relative Risiko für Blasenkrebs, vor allem bei Rauchern im Mittel leicht (bei zwei Kopien etwa 15 bis 40 Prozent).", "hinweis"]
      },
      action: "Nicht rauchen – Rauchen ist die wichtigste Ursache für Blasenkrebs. Blut im Urin immer ärztlich abklären lassen.",
      sources: [["PubMed: GWAS zu Blasenkrebs (PMID 24163127)", "https://pubmed.ncbi.nlm.nih.gov/24163127/"]]
    },
    {
      rsid: "rs995030",
      sex: "male",
      alleles: ["A", "G"],
      gene: "KITLG",
      topic: "Hodenkrebs-Veranlagung (KITLG)",
      category: "Krebsvorsorge",
      evidence: "hoch für Populationen, niedrig individuell",
      scope: "Betrifft nur Männer. Das G-Allel ist die weitaus häufigste Ausprägung, und Hodenkrebs ist selten (unter 1 Prozent Lebenszeitrisiko) und fast immer heilbar. Häufige Varianten verschieben das Risiko nur wenig. Familiäre Häufung und seltene Hochrisiko-Gene (z. B. BRCA1/2) werden nicht erfasst – ein unauffälliger Befund entlastet nicht.",
      outcomes: {
        AA: ["Keine G-Kopie erkannt", "Für diese Variante ergibt sich kein erhöhtes genetisches Risiko für Hodenkrebs.", "neutral"],
        AG: ["Eine G-Kopie erkannt", "Das G-Allel erhöht das relative Risiko für Hodenkrebs im Mittel deutlich (etwa 2,5-fach pro Kopie).", "neutral"],
        GG: ["Zwei G-Kopien erkannt", "Das G-Allel erhöht das relative Risiko für Hodenkrebs im Mittel deutlich (etwa 2,5-fach pro Kopie).", "neutral"]
      },
      action: "Männer zwischen 20 und 40 sollten die Hoden gelegentlich selbst abtasten und Verhärtungen oder Vergrößerungen zeitnah zeigen.",
      sources: [["PubMed: GWAS zu Hodenkrebs (PMID 19483681)", "https://pubmed.ncbi.nlm.nih.gov/19483681/"]]
    }
  ];

  // Kombinationsregeln: mehrere Marker ergeben zusammen einen Typ.
  // sensitive: wird erst nach ausdrücklicher Zustimmung angezeigt.
  const combos = [
    {
      rsid: "APOE",
      id: "APOE",
      markers: ["rs429358", "rs7412"],
      alleles: { rs429358: ["T", "C"], rs7412: ["C", "T"] },
      haplotypes: { "TT|CC": "ε3/ε3", "TT|CT": "ε2/ε3", "TT|TT": "ε2/ε2", "CT|CC": "ε3/ε4", "CT|CT": "ε2/ε4", "CC|CC": "ε4/ε4" },
      sensitive: true,
      sensitiveLabel: "APOE-Typ mit Aussage zum Alzheimer-Risiko",
      gene: "APOE",
      topic: "APOE-Typ (Blutfette und Alzheimer-Risiko)",
      category: "Gehirn & Gedächtnis",
      evidence: "hoch",
      scope: "APOE ε4 ist der stärkste häufige genetische Risikofaktor für Alzheimer, aber weder notwendig noch ausreichend: Viele ε4-Träger erkranken nie, viele Erkrankte tragen kein ε4. Aus zwei Rohdaten-Markern lässt sich ε2/ε4 nicht sicher vom sehr seltenen ε1/ε3 unterscheiden.",
      outcomes: {
        "ε3/ε3": ["Häufigster Typ (ε3/ε3)", "Durchschnittliches genetisches Alzheimer-Risiko und übliche Blutfettwerte.", "neutral"],
        "ε2/ε3": ["ε2/ε3", "Im Mittel etwas niedrigeres LDL-Cholesterin und leicht geringeres Alzheimer-Risiko als ε3/ε3.", "neutral"],
        "ε2/ε2": ["ε2/ε2 (selten)", "Niedrigeres Alzheimer-Risiko; selten Veranlagung zu einer Fettstoffwechselstörung (Typ-III-Hyperlipoproteinämie), besonders zusammen mit Übergewicht oder Diabetes.", "hinweis"],
        "ε2/ε4": ["ε2/ε4", "Ein ε4- und ein ε2-Allel; das Alzheimer-Risiko ist im Mittel leicht erhöht.", "hinweis"],
        "ε3/ε4": ["Eine ε4-Kopie (ε3/ε4)", "Das Alzheimer-Risiko ist im Mittel etwa 2- bis 3-fach erhöht; das LDL-Cholesterin liegt oft höher.", "auffaellig"],
        "ε4/ε4": ["Zwei ε4-Kopien (ε4/ε4)", "Das Alzheimer-Risiko ist deutlich erhöht (im Mittel etwa 8- bis 12-fach gegenüber ε3/ε3). Auch in dieser Gruppe erkrankt ein erheblicher Teil nie.", "klinisch"]
      },
      action: "Blutdruck, Blutzucker und LDL im Normbereich halten, regelmäßig bewegen, gut schlafen, Hörminderung behandeln und sozial aktiv bleiben – das ist mit einem geringeren Demenzrisiko verbunden. Bei Sorgen eine genetische Beratung nutzen.",
      sources: [["PubMed-Suche: APOE-Genotyp und Alzheimer-Risiko", "https://pubmed.ncbi.nlm.nih.gov/?term=APOE+genotype+Alzheimer+risk+meta-analysis"]]
    }
  ];


  // GRCh37, 1-based. First allele is associated with higher group means.
  const positions = {"rs4988235":[2,136608646],"rs762551":[15,75041917],"rs1801133":[1,11856378],"rs671":[12,112241766],"rs1229984":[4,100239319],"rs2282679":[4,72608383],"rs174547":[11,61570783],"rs9939609":[16,53820527],"rs1800562":[6,26093141],"rs1799945":[6,26091179],"rs1801131":[1,11854476],"rs601338":[19,49206674],"rs1801222":[10,17156151],"rs7501331":[16,81314496],"rs855791":[22,37462936],"rs10741657":[11,14914878],"rs12785878":[11,71167449],"rs1801725":[3,122003757],"rs4072037":[1,155162067],"rs1260326":[2,27730940],"rs662799":[11,116663707],"rs3764261":[16,56993324],"rs11591147":[1,55505647],"rs10455872":[6,161010118],"rs7903146":[10,114758349],"rs10830963":[11,92708710],"rs13266634":[8,118184783],"rs17782313":[18,57851097],"rs2231142":[4,89052323],"rs16890979":[4,9922167],"rs4410790":[7,17284577],"rs2472297":[15,75027880],"rs10246939":[7,141672604],"rs72921001":[11,6889648],"rs2187668":[6,32605884],"rs7454108":[6,32681483],"rs6025":[1,169519049],"rs1799963":[11,46761055],"rs28929474":[14,94844947],"rs16969968":[15,78882925],"rs10757274":[9,22096055],"rs2200733":[4,111710169],"rs1061170":[1,196659237],"rs10490924":[10,124214448],"rs4244285":[10,96541616],"rs12248560":[10,96521657],"rs1799853":[10,96702047],"rs1057910":[10,96741053],"rs9923231":[16,31107689],"rs4149056":[12,21331549],"rs3918290":[1,97915614],"rs1815739":[11,66328095],"rs5751876":[22,24837301],"rs738409":[22,44324727],"rs58542926":[19,19379549],"rs887829":[2,234668570],"rs646776":[1,109818530],"rs6511720":[19,11202306],"rs10811661":[9,22134094],"rs5219":[11,17409572],"rs4402960":[3,185511687],"rs17367504":[1,11862778],"rs1805007":[16,89986117],"rs1805008":[16,89986144],"rs12203592":[6,396321],"rs2476601":[1,114377568],"rs2066844":[16,50745926],"rs11209026":[1,67705958],"rs4349859":[6,31365787],"rs3135388":[6,32413051],"rs6983267":[8,128413305],"rs1142345":[6,18130918],"rs2395029":[6,31431780],"rs2981582":[10,123352317],"rs3803662":[16,52586341],"rs889312":[5,56031884],"rs13387042":[2,217905832],"rs1447295":[8,128485038],"rs4430796":[17,36098040],"rs10993994":[10,51549496],"rs1859962":[17,69108753],"rs4939827":[18,46453463],"rs3802842":[11,111171709],"rs2736100":[5,1286516],"rs7023329":[9,21816528],"rs1126809":[11,89017961],"rs965513":[9,100556109],"rs505922":[9,136149229],"rs2294008":[8,143761931],"rs1495741":[8,18272881],"rs995030":[12,88890671],"rs429358":[19,45411941],"rs7412":[19,45412079],"rs6693447":[1,2330190],"rs13028225":[2,220031255],"rs33972313":[5,138715502],"rs10051765":[5,176799992],"rs7740812":[6,52725787],"rs117885456":[12,96249111],"rs2559850":[12,102093459],"rs10136000":[14,105253581],"rs9895661":[17,59456589],"rs2336573":[19,8367709],"rs1131603":[22,31018975],"rs17216707":[20,52732362],"rs10745742":[12,96358529],"rs8177240":[3,133477701],"rs7385804":[7,100235970],"rs448378":[3,169100899],"rs13146355":[4,77412140],"rs11144134":[9,77499796],"rs3925584":[11,30760335],"rs7965584":[12,90305779],"rs1532423":[8,86268313],"rs2120019":[15,75334184],"rs7700970":[5,78411324]};
  const research = [
    ["rs6693447","TG","RER1","Vitamin C","Vitamin C im Plasma","https://pmc.ncbi.nlm.nih.gov/articles/PMC7783939/"],
    ["rs13028225","TC","SLC23A3","Vitamin C","Vitamin C im Plasma","https://pmc.ncbi.nlm.nih.gov/articles/PMC7783939/"],
    ["rs33972313","CT","SLC23A1","Vitamin C","Vitamin C im Plasma","https://pmc.ncbi.nlm.nih.gov/articles/PMC7783939/"],
    ["rs10051765","CT","RGS14","Vitamin C","Vitamin C im Plasma","https://pmc.ncbi.nlm.nih.gov/articles/PMC7783939/"],
    ["rs7740812","GA","GSTA5","Vitamin C","Vitamin C im Plasma","https://pmc.ncbi.nlm.nih.gov/articles/PMC7783939/"],
    ["rs117885456","AG","SNRPF","Vitamin C","Vitamin C im Plasma","https://pmc.ncbi.nlm.nih.gov/articles/PMC7783939/"],
    ["rs2559850","AG","CHPT1","Vitamin C","Vitamin C im Plasma","https://pmc.ncbi.nlm.nih.gov/articles/PMC7783939/"],
    ["rs10136000","AG","AKT1","Vitamin C","Vitamin C im Plasma","https://pmc.ncbi.nlm.nih.gov/articles/PMC7783939/"],
    ["rs9895661","TC","BCAS3","Vitamin C","Vitamin C im Plasma","https://pmc.ncbi.nlm.nih.gov/articles/PMC7783939/"],
    ["rs2336573","TC","CD320","Vitamin B12","Vitamin B12 im Blut","https://pubmed.ncbi.nlm.nih.gov/23754956/"],
    ["rs1131603","CT","TCN2","Vitamin B12","Vitamin B12 im Blut","https://pubmed.ncbi.nlm.nih.gov/23754956/"],
    ["rs17216707","TC","CYP24A1","Vitamin D","25(OH)D im Blut","https://doi.org/10.1038/s41467-017-02662-2"],
    ["rs10745742","TC","AMDHD1","Vitamin D","25(OH)D im Blut","https://doi.org/10.1038/s41467-017-02662-2"],
    ["rs8177240","GT","TF","Eisen","Serumeisen","https://doi.org/10.1186/s12263-021-00691-7"],
    ["rs7385804","AC","TFR2","Eisen","Serumeisen","https://doi.org/10.1186/s12263-021-00691-7"],
    ["rs448378","AG","MECOM","Magnesium","Magnesium im Serum","https://doi.org/10.1371/journal.pgen.1001045"],
    ["rs13146355","AG","SHROOM3","Magnesium","Magnesium im Serum","https://doi.org/10.1371/journal.pgen.1001045"],
    ["rs11144134","CT","TRPM6","Magnesium","Magnesium im Serum","https://doi.org/10.1371/journal.pgen.1001045"],
    ["rs3925584","TC","DCDC5","Magnesium","Magnesium im Serum","https://doi.org/10.1371/journal.pgen.1001045"],
    ["rs7965584","AG","ATP2B1","Magnesium","Magnesium im Serum","https://doi.org/10.1371/journal.pgen.1001045"],
    ["rs1532423","AG","Region-8","Zink","Zink in roten Blutkörperchen","https://pmc.ncbi.nlm.nih.gov/articles/PMC3766178/"],
    ["rs2120019","TC","Region-15","Zink","Zink in roten Blutkörperchen","https://pmc.ncbi.nlm.nih.gov/articles/PMC3766178/"],
    ["rs7700970","TC","BHMT","Selen","Selen im Blut","https://pmc.ncbi.nlm.nih.gov/articles/PMC3766178/"]
  ];
  // GRCh37. First allele associated with higher group means.
  const metabolic = [
    ["rs13326165",3,52532118,"AG","HDL","STAB1"],
    ["rs6805251",3,119560606,"TC","HDL","GSK3B"],
    ["rs10019888",4,26062990,"AG","HDL","C4orf52"],
    ["rs2602836",4,100014805,"AG","HDL","ADH5"],
    ["rs702485",7,6449272,"GA","HDL","DAGLB"],
    ["rs4142995",7,17919258,"GT","HDL","SNX13"],
    ["rs4917014",7,50305863,"GT","HDL","IKZF1"],
    ["rs17173637",7,150529449,"TC","HDL","TMEM176A"],
    ["rs970548",10,46013277,"CA","HDL","MARCH8-ALOX5"],
    ["rs11246602",11,51512090,"CT","HDL","OR4C46"],
    ["rs12801636",11,65391317,"AG","HDL","KAT5"],
    ["rs499974",11,75455021,"CA","HDL","MOGAT2-DGAT2"],
    ["rs4983559",14,105277209,"GA","HDL","ZBTB42-AKT1"],
    ["rs17695224",19,52324216,"GA","HDL","HAS1"],
    ["rs267733",1,150958836,"AG","LDL","ANXA9-CERS2"],
    ["rs2710642",2,63149557,"AG","LDL","EHBP1"],
    ["rs2030746",2,121309488,"TC","LDL","LOC84931"],
    ["rs1250229",2,216304384,"CT","LDL","FN1"],
    ["rs7640978",3,32533010,"CT","LDL","CMTM6"],
    ["rs4530754",5,122855416,"AG","LDL","CSNK1G3"],
    ["rs10102164",8,55421614,"AG","LDL","SOX17"],
    ["rs1801689",17,64210580,"CA","LDL","APOH"],
    ["rs364585",20,12962718,"GA","LDL","SPTLC3"],
    ["rs2328223",20,17845921,"CA","LDL","SNX5"],
    ["rs5763662",22,30378703,"TC","LDL","MTMR3"],
    ["rs12145743",1,156700651,"GT","HDL","HDGF-PMVK"],
    ["rs4650994",1,178515312,"GA","HDL","ANGPTL1"],
    ["rs1047891",2,211540507,"CA","HDL","CPS1"],
    ["rs2606736",3,11400249,"CT","HDL","ATG7"],
    ["rs2290547",3,47061183,"GA","HDL","SETD2"],
    ["rs2013208",3,50129399,"TC","HDL","RBM5"],
    ["rs3822072",4,89741269,"GA","HDL","FAM13A"],
    ["rs560887",2,169763148,"CT","GLU","G6PC2"],
    ["rs552976",2,169791438,"GA","GLU","ABCB11"],
    ["rs1387153",11,92673828,"TC","GLU","MTNR1B"],
    ["rs6975024",7,44231886,"CT","GLU","GCK"],
    ["rs2191349",7,15064309,"TG","GLU","DGKB"],
    ["rs4502156",15,62383155,"TC","GLU","C2CD4A"],
    ["rs629301",1,109818306,"TG","LDL","CELSR2"],
    ["rs1367117",2,21263900,"AG","LDL","APOB"],
    ["rs2479409",1,55504650,"GA","LDL","PCSK9"],
    ["rs4299376",2,44072576,"GT","LDL","ABCG8"]
  ];
  for (const [rsid,chr,pos,pair,trait,gene] of metabolic) {
    positions[rsid]=[chr,pos];
    const measure=trait==="GLU"?"Nüchternglukose":trait+"-Cholesterin";
    research.push([rsid,pair,gene,measure,measure,trait==="GLU"
      ?"https://broad-portal-resources.s3.amazonaws.com/reports/AMP_DCC_DAR_FUSION.phase1.v1.1.20190710.1505.pdf"
      :"https://cdn-links.lww.com/permalink/ede/b/ede_2021_10_20_shi_ede20-0855_sdc1.pdf#page="+(trait==="LDL"?38:37)]);
  }
  for (const [rsid, pair, gene, nutrient, measure, paper] of research) {
    const [high, other] = pair;
    const outcomes = {};
    for (const gt of [high+high, [high,other].sort().join(""), other+other]) {
      const n = [...gt].filter(a => a === high).length;
      outcomes[gt] = [measure + " · " + n + " × " + high,
        "In der Studie war " + high + " gegenüber " + other + " im Mittel mit höheren Werten verbunden. Die Zahl zählt Allelkopien. Sie sagt deinen Blutwert nicht voraus.", "neutral"];
    }
    rules.push({rsid, gene, nutrient, research:true, alleles:[high,other], outcomes,
      topic:nutrient+" · "+gene+" (Studienmarker)", category:"Mikronährstoffe",
      evidence:"Genomweite Assoziation mit einem Messwert, keine validierte Einnahmeregel",
      scope:"Genname bezeichnet die untersuchte Region. Übertragbarkeit zwischen Populationen begrenzt. Ein höherer Wert ist nicht automatisch besser.",
      action:"Keine Präparate aus diesem Marker ableiten. Im Nährstoff-Check findest du passende Lebensmittel.",
      sources:[["Studie · "+measure,paper]]});
  }
  for (const [id,,,,trait] of metabolic) {
    const rule=rules.find(x=>x.rsid===id);
    rule.trait=trait;
    rule.category=trait==="GLU"?"Blutzucker":"Blutfette";
    rule.action="Nur ein gemessener Laborwert zeigt deinen aktuellen Status. Die Marker können gekoppelt sein und werden nicht addiert.";
    if(trait==="GLU")rule.sources.push(["Scott et al. · Glukosestoffwechsel","https://pubmed.ncbi.nlm.nih.gov/22885924/"]);
    else rule.sources.push(["Willer et al. · Lipide","https://doi.org/10.1038/ng.2797"]);
  }
  for (const rule of rules) rule.hg19 = positions[rule.rsid];
  root.NUTRIGEN_POSITIONS = positions;
  root.NUTRIGEN_RULES = rules;
  root.NUTRIGEN_COMBOS = combos;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = rules;
    module.exports.combos = combos;
  }
})(typeof window !== "undefined" ? window : globalThis);
