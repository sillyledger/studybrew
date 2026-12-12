// One-off helper: flatten lib/i18n/en.ts into chunks of at most 100 strings.
// Each chunk is a JSON object { "en.path[0]": "English text", ... }.
// Translate a chunk by writing scripts/translation-chunks/nl-XX.json with the
// same keys, then run scripts/merge-translation.mjs.
//
// Never writes to en.ts, zh-CN.ts or zh-TW.ts.

import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const root = path.resolve(import.meta.dirname, "..");
const chunkDir = path.join(root, "scripts/translation-chunks");
fs.mkdirSync(chunkDir, { recursive: true });

const source = fs.readFileSync(path.join(root, "lib/i18n/en.ts"), "utf8");
const js = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
// en.ts builds its menu slice from site-menus; the shape of those items is all
// the dictionary needs.
const slugs = [
  "tap-a-word", "dictionary", "notes-and-import", "words-and-review", "flashcards",
  "stories-and-reads", "learners", "mainland-china", "students", "parents", "tutors",
];
const menu = slugs.map((slug) => ({ slug, title: "", line: "", previewText: "", previewLink: "", href: "" }));
const mod = { exports: {} };
new Function("exports", "require", "module", js)(
  mod.exports,
  (id) => (id.includes("site-menus") ? { PRODUCT_ITEMS: menu.slice(0, 6), AUDIENCE_ITEMS: menu.slice(6) } : {}),
  mod
);

const flat = {};
function walk(value, at) {
  if (typeof value === "string") {
    flat[at] = value;
    return;
  }
  if (value === null || typeof value !== "object") return; // numbers and booleans are data
  if (Array.isArray(value)) {
    value.forEach((item, i) => walk(item, `${at}[${i}]`));
    return;
  }
  for (const [key, item] of Object.entries(value)) walk(item, at ? `${at}.${key}` : key);
}
walk(mod.exports.en, "");

const entries = Object.entries(flat);
for (let start = 0; start < entries.length; start += 100) {
  const n = Math.floor(start / 100) + 1;
  const name = `en-${String(n).padStart(2, "0")}.json`;
  fs.writeFileSync(path.join(chunkDir, name), `${JSON.stringify(Object.fromEntries(entries.slice(start, start + 100)), null, 2)}\n`);
}
fs.writeFileSync(path.join(chunkDir, "manifest.json"), `${JSON.stringify({ count: entries.length, chunks: Math.ceil(entries.length / 100) }, null, 2)}\n`);
console.log(`${entries.length} strings in ${Math.ceil(entries.length / 100)} chunks`);
