// One-off helper: merge the translated nl-XX.json chunks into lib/i18n/nl.ts.
// Another language: node scripts/merge-translation.mjs de (de-XX.json -> de.ts).
// The English dictionary is the template, so the nested shape, arrays and
// non-string values stay exactly as they are. Only string values are replaced.
//
// Run only after every chunk has a translated counterpart.

import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const root = path.resolve(import.meta.dirname, "..");
const chunkDir = path.join(root, "scripts/translation-chunks");
const LANGUAGES = { nl: "Dutch", de: "German", fr: "French", ko: "Korean", ja: "Japanese", es: "Spanish", "pt-BR": "Brazilian Portuguese" };
const locale = process.argv[2] ?? "nl";
if (!LANGUAGES[locale]) throw new Error(`Unknown locale ${locale}`);
const manifest = JSON.parse(fs.readFileSync(path.join(chunkDir, "manifest.json"), "utf8"));
// The manifest describes the Dutch run; later languages count their own chunks.
const chunks = locale === "nl" ? manifest.chunks : fs.readdirSync(chunkDir).filter((f) => new RegExp(`^${locale}-\\d+\\.json$`).test(f)).length;

const source = fs.readFileSync(path.join(root, "lib/i18n/en.ts"), "utf8");
const js = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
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
const en = mod.exports.en;

const flat = {};
function walk(value, at) {
  if (typeof value === "string") { flat[at] = value; return; }
  if (value === null || typeof value !== "object") return;
  if (Array.isArray(value)) { value.forEach((item, i) => walk(item, `${at}[${i}]`)); return; }
  for (const [key, item] of Object.entries(value)) walk(item, at ? `${at}.${key}` : key);
}
walk(en, "");

const translated = {};
for (let n = 1; n <= chunks; n++) {
  const name = `${locale}-${String(n).padStart(2, "0")}.json`;
  const file = path.join(chunkDir, name);
  if (!fs.existsSync(file)) throw new Error(`Missing ${name}`);
  Object.assign(translated, JSON.parse(fs.readFileSync(file, "utf8")));
}

const missing = Object.keys(flat).filter((key) => !(key in translated));
const extra = Object.keys(translated).filter((key) => !(key in flat));
// English menu.* entries are empty on purpose (filled from site-menus at runtime),
// but a translation must have text for them. Every other key must have text too.
const empty = Object.entries(translated)
  .filter(([key, value]) => typeof value !== "string" || (!value && (key.startsWith("menu.") || flat[key] !== "")))
  .map(([key]) => key);

// zh-CN and zh-TW must not ship empty menu text either (the nav would show blanks).
for (const file of ["zh-CN", "zh-TW"]) {
  const source = fs.readFileSync(path.join(root, `lib/i18n/${file}.ts`), "utf8");
  const out = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
  const m = { exports: {} };
  new Function("exports", "require", "module", out)(m.exports, () => ({}), m);
  const dict = Object.values(m.exports).find((v) => v && typeof v === "object" && v.menu);
  for (const [slug, text] of Object.entries(dict?.menu ?? {}))
    for (const [field, value] of Object.entries(text))
      if (!value) empty.push(`${file}:menu.${slug}.${field}`);
}
if (missing.length || extra.length || empty.length) {
  throw new Error(`Keys (empty: ${empty.join(", ") || "none"}): ${missing.length} missing, ${extra.length} extra, ${empty.length} empty`);
}

function apply(value, at) {
  if (typeof value === "string") return translated[at];
  if (value === null || typeof value !== "object") return value;
  if (Array.isArray(value)) return value.map((item, i) => apply(item, `${at}[${i}]`));
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, apply(item, at ? `${at}.${key}` : key)]));
}

const dict = apply(en, "");
const header = `// ${LANGUAGES[locale]} text for the site. Same nested shape as en.ts (Dict), so a missing\n// or extra key is a type error. Generated from reviewed translation chunks;\n// regenerate with scripts/merge-translation.mjs${locale === "nl" ? "" : ` ${locale}`}, never edit by hand.\n//\n// "{name}" is a placeholder filled with fmt(). "\\n" is a line-break\n// opportunity. English learning content stays English.\n\nimport type { Dict } from "./en";\n\nexport const ${locale.replace("-", "")}: Dict = `;
fs.writeFileSync(path.join(root, `lib/i18n/${locale}.ts`), `${header}${JSON.stringify(dict, null, 2)};\n`);
console.log(`Wrote lib/i18n/${locale}.ts with ${Object.keys(flat).length} strings`);
