# Nutrigen Lokal

Installationsfreie, vollständig lokale Auswertung ausgewählter ernährungsbezogener Marker aus einem entpackten 23andMe-Rohdatenexport.

## Quick start

Requires Node.js 20+ for building and testing. No package installation is needed.
Run `node build.js` and open `dist/nutrigen-local-en.html` or `dist/nutrigen-local.html` in your browser.
Use the synthetic demo first. The browser app runs offline. The optional developer tool in `tools/` contacts Ensembl with public catalogue IDs.

**Privacy:** Keep DNA files, reports, screenshots and personal data outside this public repository. Use only synthetic examples in issues and pull requests. Exported reports contain sensitive genetic information.

## Start

1. Repository klonen oder ZIP entpacken und im Projektordner `node build.js` ausführen.
2. `dist/nutrigen-local.html` doppelt anklicken und in einem aktuellen Browser öffnen.
3. Den entpackten 23andMe-Export (`.txt`) in die markierte Fläche ziehen.
4. Optional über **Drucken / PDF** einen lokalen PDF-Bericht erzeugen.

Mit **Demo öffnen** lässt sich die Oberfläche ohne echte Genomdaten ausprobieren.

Es werden keine Daten übertragen. Die Content-Security-Policy verbietet der App Netzwerkverbindungen (`connect-src 'none'`). Externe Quellen werden erst geöffnet, wenn ein Quellenlink ausdrücklich angeklickt wird; dabei wird ein neuer Tab geöffnet.

## Umfang

### Version 0.10 · English / Deutsch

Open either standalone HTML file in a modern browser. Choose English or Deutsch from the navigation. The file is processed again locally on language change. Dietary preferences are retained, the overview reopens and APOE is hidden again. The English edition uses condensed interpretations. Source articles may be in their original language. A marker association cannot diagnose disease, predict a blood test result or determine a supplement dose. Never change medication based on this report.

Beide HTML-Dateien sind zweisprachig. Beim Wechsel wird die Datei lokal erneut eingelesen. Die Ernährungsangaben bleiben erhalten, die Übersicht öffnet sich und APOE wird erneut ausgeblendet. Die englischen Befundtexte sind redaktionell gekürzt. In der Entwickleransicht index.html steht nur Deutsch zur Verfügung. Mit node build.js werden beide vollständigen Offline-Ausgaben erzeugt.

158 Marker, 157 Auswertungen einschließlich APOE, 161 Wissenseinträge. Neu sind 21 HDL-, 15 LDL- und 6 Nüchternglukose-Marker. Keine Addierung korrelierter Varianten. Die 71 Änderungen im Wissensbereich beziehen sich auf die gespeicherte Basis 0.8.

- [Lipide, eTables 4.2B und 4.2C](https://cdn-links.lww.com/permalink/ede/b/ede_2021_10_20_shi_ede20-0855_sdc1.pdf) und [Willer et al.](https://doi.org/10.1038/ng.2797). Erstes Allel im neuen Regelsatz entspricht dem höheren Gruppenmittel. Bei negativem Effekt wurde die Reihenfolge umgekehrt.
- [Glukose, Tabelle 25, Spalte EFFECTknown](https://broad-portal-resources.s3.amazonaws.com/reports/AMP_DCC_DAR_FUSION.phase1.v1.1.20190710.1505.pdf) und [Scott et al.](https://pubmed.ncbi.nlm.nih.gov/22885924/). Genbezeichnungen kennzeichnen die Region. Keine Vorhersage des individuellen Laborwerts.

### Version 0.9.1

Unter Ernährung blendet „Gene und Genotypen anzeigen“ die Marker als Text unter den Empfehlungen ein. Im Gesamtbericht und im persönlichen JSON bleiben die Marker enthalten. Der Wissensstand bleibt 0.9.

### Version 0.9 · 17.12.2026

Die Navigation links (mobil oben) führt zum Import, zur Übersicht, zu Befunden, Ernährung, DNA-Atlas und Wissen. Ohne DNA sind Import, Demo und Wissen verfügbar. Beim Import einer weiteren Datei werden die bisherigen Ergebnisse verworfen. Die Gesamtbericht-Funktion druckt alle Befunde einschließlich ausgefilterter Einträge. Vorher die Freigabe für APOE kontrollieren.

Unter **Wissen** kann der öffentliche Katalog separat als JSON gespeichert werden. Er enthält keine persönlichen Ergebnisse. In einer geöffneten Befundzeile führt die Wissen-Schaltfläche direkt zur Evidenz. Der Rücksprung ist nur bei sichtbarem, auswertbarem Befund verfügbar.

- 115 Katalogeinträge zu Regeln, drei Hypothesen und ein Ernährungshinweis.
- 23 Studienmarker als Beobachtung, drei Vitamin-D-Marker mit dokumentierter Replikation, zwei CYP2C19-Marker mit klinischem Leitlinienbezug. Die 87 übrigen Regeltexte sind übernommen und in der neuen Klassifikation offen.
- 29 Änderungen gegenüber dem aus 0.8 rekonstruierten und fest gespeicherten Stand in snapshot-08.js. 28 Einstufungen und ein neuer Eintrag. Keine neue persönliche Auswertungsregel. Der Vergleich bezieht sich auf Katalogfelder, nicht auf den gesamten Quellcode.
- Die fünf Typen betreffen die hinterlegte Aussage. Sie ersetzen weder eine systematische Evidenzprüfung noch die Bestätigung eines Genotyps.
- Quellen der Ergänzungen [Wang et al.](https://pubmed.ncbi.nlm.nih.gov/20541252/), [CPIC](https://pubmed.ncbi.nlm.nih.gov/35034351/) und [DGE](https://www.dge.de/gesunde-ernaehrung/faq/nahrungsergaenzungsmittel).

### Version 0.8 · 17.12.2026

Nach dem Import startet die Übersicht. Unter Befunde lassen sich Volltext, Themengebiet und Einordnung kombinieren. Die Filter gelten für den Bildschirm. Die PDF-Druckansicht umfasst auch ausgefilterte Befunde und den Nährstoff-Check. APOE kann über die Übersicht ein- und ausgeblendet werden. Vor dem Export die Auswahl prüfen.

Der Bereich Forschung ist auch vor dem Import über die Startseite zugänglich. Er enthält ausschließlich redaktionelle Inhalte, keine individuellen Treffer. Er wird beim Druck und JSON-Export ausgelassen.

**Katalogprüfung** · [Genome Gazing](https://conjectures.claude.com/genome-gazing), Stand 17.12.2026. Titelsichtung von 270 Einträgen mit Fokus auf menschliche Genetik, Ernährung und Stoffwechsel. Drei Hypothesen vertieft. Keine vollständige Replikation oder systematische Literaturübersicht.

| Hypothese | Projektentscheidung |
| --- | --- |
| [SRL, 281](https://conjectures.claude.com/genome-gazing/281) | Eine Indel- und Spleißhypothese erfordert eine verifizierte Darstellung pro Referenzversion. Kein Ersatz durch einen gekoppelten SNP. |
| [ERFAD, 292](https://conjectures.claude.com/genome-gazing/292) | Ein vorgeschlagener Stoffwechselweg begründet keine individuelle Tryptophanzufuhr. |
| [Kurze Duplikationen, 152](https://conjectures.claude.com/genome-gazing/152) | Die Herkunft einer neu aufgetretenen Variante lässt sich mit einem einzelnen Chip-Export nicht prüfen. |

Für künftige Regeln getrennt prüfen, ob der Marker technisch zuordenbar ist, ob der Zusammenhang in menschlichen Daten unabhängig bestätigt wurde und ob sich aus einer Intervention ein Nutzen ergibt.

Version 0.8 umfasst 115 Auswertungen aus 116 Markern. Die Anzahl ist kein Maß für die Vorhersagekraft.

### DNA-Atlas · 17.12.2026

- 23 zusätzliche Studienmarker für Vitamin C (9), Vitamin B12 (2), Vitamin D (2), Eisen (2), Magnesium (5), Zink (2) und Selen (1). Jeder Eintrag zählt Kopien des Allels, das mit höheren mittleren Messwerten verbunden war. Keine Addition, keine Bedarfsprognose. Der Quellennachweis steht beim Marker.
- 13 Themen im Nährstoff-Check, Beispieltag und Hinweise für gesunde Erwachsene je nach Ernährungsweise und Aufenthalt im Freien. Diese Angaben verändern die Check-Ansicht und den Ausdruck. Das JSON enthält den genetischen Bericht und den herkömmlichen Ernährungsteil, keine Antworten zum Lebensstil.
- Interaktiver Wissensgraph mit Themenwahl und Marker-Details. Lebensmittel stammen aus der Ernährungsebene. Die Verbindung zu einem Marker ist keine nachgewiesene Gen-Diät-Interaktion.
- Chromosomen-Explorer mit Suche, Filter und proportionalen Referenzlängen nach UCSC hg19. Positionen 1-basiert, X/Y aktuell ohne Regeln. Nur bei erkanntem GRCh37 erfolgt der exakte Positionsvergleich. Bei anderen oder unbekannten Builds wird nach Chromosom und rsID zugeordnet. Keine Koordinatenumrechnung. Konflikte zwischen Genotypen werden gesperrt.
- Einzeldatei mit node build.js erzeugen. Das Referenzverzeichnis in rules.js und die synthetischen Testdaten bei Änderungen der Positionen gemeinsam prüfen.

### Quellen der Erweiterung

[Vitamin C](https://pmc.ncbi.nlm.nih.gov/articles/PMC7783939/) · [B12](https://pubmed.ncbi.nlm.nih.gov/23754956/) · [Vitamin D](https://doi.org/10.1038/s41467-017-02662-2) · [Positionen Vitamin D hg19](https://academic.oup.com/ije/article/48/5/1416/5265299) · [Magnesium](https://doi.org/10.1371/journal.pgen.1001045) · [Eisen](https://doi.org/10.1186/s12263-021-00691-7) · [Spurenelemente](https://pmc.ncbi.nlm.nih.gov/articles/PMC3766178/) · [Ergänzende Variantentabelle](https://pmc.ncbi.nlm.nih.gov/articles/PMC9257254/) · [UCSC](https://hgdownload.soe.ucsc.edu/goldenPath/hg19/bigZips/hg19.chrom.sizes)

[DGE Ernährung](https://www.dge.de/gesunde-ernaehrung/gut-essen-und-trinken/dge-empfehlungen/) · [DGE pflanzliche Ernährung 2026](https://www.dge.de/presse/meldungen/2026/auf-welche-naehrstoffe-es-bei-vegetarischer-veganer-ernaehrung-ankommt/) · [DGE B12](https://www.dge.de/wissenschaft/referenzwerte/vitamin-b12) · [DGE Vitamin D](https://www.dge.de/gesunde-ernaehrung/faq/vitamin-d/) · [Meta-Analyse 2026 zu Gewicht und BMI](https://pubmed.ncbi.nlm.nih.gov/42782173/)

### Bisheriger Katalog


- **Verdauung:** Laktase (MCM6/LCT)
- **Genussmittel:** Koffeinabbau und Kaffeekonsum (CYP1A2, AHR, CYP1A1–CYP1A2), Alkoholabbau (ALDH2, ADH1B)
- **Mikronährstoffe:** Folat (MTHFR C677T, A1298C), Vitamin B12 (FUT2, CUBN), Beta-Carotin (BCO1), Vitamin D (GC, CYP2R1, DHCR7), Eisen/Hämoglobin (TMPRSS6), Kalzium (CASR), Magnesium (MUC1)
- **Makronährstoffe:** mehrfach ungesättigte Fettsäuren (FADS1)
- **Blutfette:** Triglyceride (GCKR, APOA5), HDL (CETP), LDL (PCSK9 R46L), Lipoprotein(a) (LPA)
- **Blutzucker:** TCF7L2, MTNR1B, SLC30A8
- **Energiehaushalt:** populationsbasierte Gewichts-Assoziation (FTO, MC4R)
- **Harnsäure:** ABCG2, SLC2A9
- **Geschmack:** Bitter (TAS2R38, Näherung über eine Variante), Koriander (OR6A2)
- **Klinische Hinweise:** HFE C282Y/H63D, Zöliakie-Veranlagung über HLA-DQ2.5/DQ8-Markervarianten, Thromboseneigung (Faktor-V-Leiden, Prothrombin G20210A)
- **Medikamente (Pharmakogenetik, nach CPIC):** CYP2C19 *2/*17 (Clopidogrel, Säureblocker, Antidepressiva), CYP2C9 *2/*3 und VKORC1 (Gerinnungshemmer, NSAR), SLCO1B1 *5 (Statine), DPYD *2A (5-FU/Capecitabin)
- **Herz & Gefäße:** koronare Herzkrankheit (9p21), Vorhofflimmern (PITX2)
- **Augen:** altersabhängige Makuladegeneration (CFH, ARMS2)
- **Lunge & Leber:** Alpha-1-Antitrypsin PiZ (SERPINA1), Nikotinabhängigkeit/Lungenkrebsrisiko bei Rauchern (CHRNA5)
- **Leber:** Fettleber-Veranlagung (PNPLA3 I148M, TM6SF2 E167K), Gilbert-Syndrom (UGT1A1)
- **Weitere Blutfette & Blutzucker:** LDL (SORT1, LDLR), Typ-2-Diabetes (CDKN2A/B, KCNJ11, IGF2BP2)
- **Blutdruck:** NPPA/NPPB-Region
- **Haut & Sonne:** Sonnenempfindlichkeit und Melanomrisiko (MC1R R151C/R160W, IRF4)
- **Immunsystem:** Autoimmunneigung (PTPN22), Morbus Crohn (NOD2 R702W), Schutzvariante IL23R, HLA-B27 (Morbus Bechterew), HLA-DRB1*15:01 (Multiple Sklerose)
- **Krebsvorsorge (häufige Varianten mit kleinem Einzeleffekt):** Brust (FGFR2, TOX3, MAP3K1, 2q35), Prostata (8q24, HNF1B, MSMB, 17q24), Darm (8q24 rs6983267, SMAD7, 11q23), Lunge (TERT), Haut (CDKN2A-Region, TYR), Schilddrüse (FOXE1), Bauchspeicheldrüse/Blutgruppe (ABO), Magen und Blase (PSCA), Blase (NAT2), Hoden (KITLG)
- **Weitere Medikamente:** TPMT *3C (Azathioprin/Mercaptopurin), HLA-B*57:01 (Abacavir)
- **Fitness & Schlaf:** Muskelfasertyp (ACTN3), Koffeinempfindlichkeit (ADORA2A)
- **Gehirn & Gedächtnis:** APOE-Typ (ε2/ε3/ε4 aus rs429358 + rs7412) – **standardmäßig ausgeblendet**, erst nach ausdrücklicher Zustimmung sichtbar; vorher fließt er weder in Zähler, Ernährungsplan noch JSON-Export ein

Bewusst nicht enthalten sind Marker mit strangsymmetrischen Allelen und widersprüchlicher Effektrichtung (z. B. TCN2, BCO1 R267S, PPARG, SERPINA1 PiS) sowie seltene Hochrisiko-Varianten wie BRCA1/2, Lynch-Syndrom oder CFTR: Sie liegen in 23andMe-Rohdaten oft nur unter internen IDs vor, und Studien zeigen für seltene Varianten in Rohdaten sehr hohe Falsch-positiv-Raten. Dafür sind klinische Tests nötig. Auch die enthaltenen seltenen Varianten (Prothrombin, PiZ, DPYD) müssen vor jeder Entscheidung im Labor bestätigt werden. Nicht jeder Marker ist auf jeder 23andMe-Chipversion vorhanden; fehlende Marker erscheinen unter „Nicht auswertbare Marker“.

## Krebsrisiko-Marker: was sie können und was nicht

Die Krebs-Marker sind häufige Varianten aus großen Assoziationsstudien. Jede einzelne verschiebt das Risiko nur um etwa 10 bis 50 Prozent relativ – viel weniger als Rauchen, Alkohol, Übergewicht oder eine familiäre Belastung. Die App bildet bewusst **keinen Gesamt-Risikowert**: Seriöse polygene Scores brauchen Hunderte bis Tausende Varianten und eine Kalibrierung auf die eigene Herkunft.

**Nicht enthalten** sind die seltenen Hochrisiko-Gene (BRCA1/2, PALB2, Lynch-Syndrom-Gene, APC, TP53 …). Ein unauffälliger Bericht schließt erbliche Krebsformen daher nicht aus. Bei mehreren oder früh erkrankten Angehörigen ist eine humangenetische Beratung der richtige Weg.

Prostata- und Hodenkrebs-Marker tragen `sex: "male"`. Die App leitet das Geschlecht aus den Y-Chromosom-Zeilen des Exports ab (bei Frauen nur No-Calls) und führt diese Marker bei weiblichen Dateien unter „Nicht auswertbare Marker“ als „betrifft nur Männer“. Ohne genügend Y-Zeilen (z. B. in der Demo) werden alle Marker gezeigt.

## Ernährungsteil

Der Bericht beginnt mit „Was bedeutet das für meine Ernährung?“:

1. **Deine wichtigsten Punkte** – die bis zu fünf dringlichsten Handlungsanweisungen aus nicht-neutralen Befunden.
2. **Mehr davon / Weniger davon** – konkrete Lebensmittel, jeweils mit den auslösenden Markern; gleiche Lebensmittel mehrerer Marker werden gebündelt.
3. **Deine Hinweise im Detail** – Begründung je Lebensmittelbereich (z. B. Milch, Getränke, Fette, Kohlenhydrate, Gluten, Vitamine & Mineralstoffe, Medikamente & Ernährung).
4. **Grundlage für alle** – evidenzbasierte Basisernährung nach den DGE-Empfehlungen. Sie wiegt schwerer als jede Genvariante.
5. **Diese Messungen und Abklärungen könnten sich lohnen** – z. B. Ferritin, 25(OH)D, Lipidprofil, Lp(a), HbA1c, Harnsäure, Makula-Kontrolle, Gerinnungsbestätigung, Medikationsplan.

Die Inhalte liegen in `diet.js` (Bereich, Abklärung und Hinweis je Genotyp mit Titel, Text sowie Mehr-/Weniger-Listen; getrennt vom medizinischen Regelsatz in `rules.js`). Es werden bewusst keine Supplement-Dosierungen genannt.

Der Regelsatz ist absichtlich konservativ. Ein fehlender oder unauffälliger Marker schließt weder ein Merkmal noch ein Gesundheitsrisiko aus. Die App diagnostiziert nicht und gibt keine Dosierungen vor.

## Unterstütztes Format

Erwartet werden vier durch Tabs oder Leerzeichen getrennte Spalten:

```text
rsid chromosome position genotype
rs4988235 2 136608646 AG
```

Kommentarzeilen beginnen mit `#`. No-Calls wie `--` werden erkannt. Die App verlässt sich auf die im 23andMe-Export verwendete Plus-Strang-Orientierung; Anbieterfremde oder konvertierte Dateien müssen vorab validiert werden.

## Regeln erweitern

Jede Regel in `rules.js` trägt unter `alleles` die beiden Allele auf dem Plus-Strang (GRCh37/38, wie im 23andMe-Export), z. B. `["G", "A"]` für rs4988235. Die Genotyp-Schlüssel in `outcomes` müssen genau die drei daraus gebildeten, alphabetisch sortierten Kombinationen sein (`AA`, `AG`, `GG`). Gen-Strang-Notationen aus der Literatur (z. B. „-13910 C>T“) müssen vorher umgerechnet werden; ein Test prüft das. Das Skript `node tools/check-alleles.js` gleicht alle Regeln in einem Durchgang gegen Ensembl (GRCh37) ab und warnt bei strangsymmetrischen Allelen (A/T, C/G). Mit `--write-sample` schreibt es zusätzlich `tests/sample-23andme.txt` mit echten Positionen und synthetischen Genotypen neu. Das Skript braucht Internet; die App selbst bleibt offline. Die Effektrichtung (welches Allel welchen Effekt hat) muss weiterhin aus der Literatur bzw. dem GWAS-Katalog auf den Plus-Strang übertragen werden.

## Tests

Voraussetzung: Node.js 20 oder neuer.

```powershell
node --test tests/*.test.js
```

Die Datei `tests/sample-23andme.txt` enthält ausschließlich synthetische Testdaten.

## Medizinischer Hinweis

Nur Informations- und Forschungsprototyp, kein Medizinprodukt. Rohdaten von Direct-to-Consumer-Tests können Fehlklassifikationen enthalten. Potenziell medizinisch relevante Treffer müssen in einem qualifizierten Labor bestätigt und durch eine fachkundige Person eingeordnet werden. Ernährung, Symptome, Familienanamnese und Laborwerte sind für individuelle Entscheidungen unverzichtbar.

## Datenschutz

Genomdaten sind hochsensibel. Berichte und Rohdaten sollten nur verschlüsselt gespeichert und nicht unbedacht per E-Mail oder Cloudfreigabe versendet werden. Beim Schließen des Tabs werden die eingelesenen Daten aus dem Arbeitsspeicher der App entfernt; gespeicherte Downloads bleiben davon unberührt.
