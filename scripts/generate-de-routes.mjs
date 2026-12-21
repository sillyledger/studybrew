// One-off generator for app/(de)/**: mirrors every route under app/(nl) with
// the German locale. Page bodies are shared components that take a locale; a
// route file only carries metadata and the locale prop.
//
// Not a build step: run it once, review the output, commit it.

import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const from = path.join(root, "app/(nl)");
const to = path.join(root, "app/(de)");

const swaps = [
  ['"nl"', '"de"'],
  ['"/nl"', '"/de"'],
  ["/nl-tw", "/de"],
  ["/nl/", "/de/"],
  ["under /nl.", "under /de."],
  ["nl_NL", "de_DE"],
  ["Personage niet gevonden", "Figur nicht gefunden"],
  ["Study Brew verhalen", "Study Brew Geschichten"],
  ["Dutch", "German"],
];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const src = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(src);
      continue;
    }
    const rel = path.relative(from, src);
    const dest = path.join(to, rel.startsWith("nl/") ? rel.replace(/^nl/, "de") : rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    let text = fs.readFileSync(src, "utf8");
    for (const [a, b] of swaps) text = text.split(a).join(b);
    fs.writeFileSync(dest, text);
    console.log(path.relative(root, dest));
  }
}

walk(from);
