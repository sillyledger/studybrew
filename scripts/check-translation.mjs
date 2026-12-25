// Checks a translated dictionary against en.ts: same keys, same placeholders,
// same number of explicit line breaks. Reports copy intentionally left in
// English (brand names, file types, etc.).
// Dutch by default; for German: node scripts/check-translation.mjs de

import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const root = path.resolve(import.meta.dirname, "..");
const locale = process.argv[2] ?? "nl";
const slugs = [
  "tap-a-word", "dictionary", "notes-and-import", "words-and-review", "flashcards",
  "stories-and-reads", "learners", "mainland-china", "students", "parents", "tutors",
];
const menu = slugs.map((slug) => ({ slug, title: "", line: "", previewText: "", previewLink: "", href: "" }));

function load(name) {
  const source = fs.readFileSync(path.join(root, `lib/i18n/${name}.ts`), "utf8");
  const js = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  const mod = { exports: {} };
  new Function("exports", "require", "module", js)(
    mod.exports,
    (id) => (id.includes("site-menus") ? { PRODUCT_ITEMS: menu.slice(0, 6), AUDIENCE_ITEMS: menu.slice(6) } : {}),
    mod
  );
  const flat = {};
  const walk = (value, at) => {
    if (typeof value === "string") { flat[at] = value; return; }
    if (value === null || typeof value !== "object") return;
    if (Array.isArray(value)) { value.forEach((item, i) => walk(item, `${at}[${i}]`)); return; }
    for (const [key, item] of Object.entries(value)) walk(item, at ? `${at}.${key}` : key);
  };
  walk(mod.exports[name.replace("-", "")], "");
  return flat;
}

const en = load("en");
const nl = load(locale);
const missing = Object.keys(en).filter((key) => !(key in nl));
const extra = Object.keys(nl).filter((key) => !(key in en));

const placeholders = (text) => [...text.matchAll(/\{\s*([\w.]+)\s*\}/g)].map((m) => m[1]).sort();
const badPlaceholders = Object.keys(en)
  .filter((key) => key in nl)
  .filter((key) => JSON.stringify(placeholders(en[key])) !== JSON.stringify(placeholders(nl[key])))
  .map((key) => `${key}: ${JSON.stringify(placeholders(en[key]))} vs ${JSON.stringify(placeholders(nl[key]))}`);
const badBreaks = Object.keys(en)
  .filter((key) => key in nl && (en[key].match(/\\n/g) ?? []).length !== (nl[key].match(/\\n/g) ?? []).length);

const same = Object.keys(en).filter((key) => key in nl && nl[key] === en[key] && en[key] !== "");

console.log(`en strings: ${Object.keys(en).length}, ${locale} strings: ${Object.keys(nl).length}`);
console.log(`missing: ${missing.length}, extra: ${extra.length}`);
console.log(`placeholder mismatches: ${badPlaceholders.length}`);
console.log(`line-break mismatches: ${badBreaks.length}`);
console.log(`\nleft in English on purpose (${same.length}):`);
for (const key of same) console.log(`  ${key} = ${en[key].slice(0, 70)}`);
if (missing.length || extra.length || badPlaceholders.length || badBreaks.length) process.exitCode = 1;
