"use strict";

// Prüft die Plus-Strang-Allele aller Regeln gegen Ensembl (GRCh37, wie 23andMe).
// Braucht Internet – die App selbst bleibt offline.
//
//   node tools/check-alleles.js                 Allele prüfen
//   node tools/check-alleles.js --write-sample  zusätzlich tests/sample-23andme.txt
//                                               mit echten Positionen und synthetischen
//                                               Genotypen neu schreiben

const fs = require("node:fs");
const path = require("node:path");
const rules = require("../rules.js");

const ENDPOINT = "https://grch37.rest.ensembl.org/variation/homo_sapiens";

async function fetchVariants(ids) {
  const result = {};
  for (let i = 0; i < ids.length; i += 200) {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ids: ids.slice(i, i + 200) })
    });
    if (!response.ok) throw new Error(`Ensembl antwortet mit HTTP ${response.status}`);
    Object.assign(result, await response.json());
  }
  return result;
}

function primaryMapping(variant) {
  return (variant.mappings || []).find((m) => /^(\d+|X|Y|MT)$/.test(m.seq_region_name));
}

function syntheticGenotype(rule, index) {
  const [a, b] = rule.alleles;
  return [a + a, a + b, b + b][index % 3].split("").sort().join("");
}

(async () => {
  // Kombinationsregeln (APOE) werden in ihre Einzelmarker zerlegt; in der Beispieldatei
  // erhalten sie den Referenz-Typ (erstes Allel homozygot, bei APOE ε3/ε3).
  const checks = [
    ...rules,
    ...(rules.combos || []).flatMap((combo) => combo.markers.map((rsid) => ({ rsid, gene: `${combo.gene} (${rsid})`, alleles: combo.alleles[rsid], fixed: true })))
  ];
  const ids = checks.map((rule) => rule.rsid);
  const variants = await fetchVariants(ids);
  let problems = 0;
  const sampleLines = [];

  checks.forEach((rule, index) => {
    const variant = variants[rule.rsid];
    const mapping = variant && primaryMapping(variant);
    if (!mapping) {
      problems += 1;
      console.log(`✖ ${rule.rsid}: nicht in Ensembl gefunden`);
      return;
    }
    const known = mapping.allele_string.split("/");
    const missing = rule.alleles.filter((allele) => !known.includes(allele));
    const palindromic = ["AT", "CG"].includes([...rule.alleles].sort().join(""));
    if (missing.length) {
      problems += 1;
      console.log(`✖ ${rule.rsid} (${rule.gene}): Regel nutzt ${rule.alleles.join("/")}, Ensembl kennt ${mapping.allele_string}`);
    } else {
      console.log(`✔ ${rule.rsid} (${rule.gene}): ${rule.alleles.join("/")} ⊂ ${mapping.allele_string}${palindromic ? "  ⚠ strangsymmetrisch – Effektrichtung besonders sorgfältig prüfen" : ""}`);
    }
    sampleLines.push(`${rule.rsid}\t${mapping.seq_region_name}\t${mapping.start}\t${rule.fixed ? rule.alleles[0].repeat(2) : syntheticGenotype(rule, index)}`);
  });

  if (process.argv.includes("--write-sample")) {
    const header = "# Beispiel im 23andMe-Rohdatenformat – ausschließlich synthetische Testdaten\n# build 37\n# rsid chromosome position genotype\n";
    const target = path.join(__dirname, "..", "tests", "sample-23andme.txt");
    fs.writeFileSync(target, header + sampleLines.join("\n") + "\n", "utf8");
    console.log(`\nBeispieldatei geschrieben: ${target}`);
  }

  console.log(problems ? `\n${problems} Problem(e) gefunden.` : `\nAlle ${checks.length} Marker passen zu Ensembl.`);
  process.exitCode = problems ? 1 : 0;
})().catch((error) => {
  console.error(error.message);
  process.exitCode = 2;
});
