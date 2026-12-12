// One-off generator for app/(nl)/nl/**: mirrors every route under app/(tw)/zh-tw
// with the Dutch locale. Page bodies are shared components that take a locale;
// a route file only carries metadata and the locale prop.
//
// Not a build step: run it once, review the output, commit it.

import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const from = path.join(root, "app/(tw)");
const to = path.join(root, "app/(nl)");

// The root layout is written by hand.
const SKIP = new Set(["layout.tsx"]);

const swaps = [
  ['"zh-TW"', '"nl"'],
  ['lang="zh-TW"', 'lang="nl"'],
  ['"/zh-tw"', '"/nl"'],
  ["zh_TW", "nl_NL"],
  ["https://studybrew.co/zh-tw/", "https://studybrew.co/nl/"],
  ['"找不到這個人物 | Study Brew"', '"Personage niet gevonden | Study Brew"'],
  [
    '`${character.name}，${details?.role ?? character.role} | Study Brew 故事`',
    '`${character.name} — ${details?.role ?? character.role} | Study Brew verhalen`',
  ],
  ["/zh-tw/stories/story-valley/", "/nl/stories/story-valley/"],
  ["/zh", "/nl"],
  ["Traditional Chinese", "Dutch"],
  ["Traditional", "Dutch"],
];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const src = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(src);
      continue;
    }
    const rel = path.relative(from, src);
    if (SKIP.has(rel)) continue;
    const outRel = rel.startsWith("zh-tw/") ? rel.replace(/^zh-tw/, "nl") : rel;
    const dest = path.join(to, outRel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    let text = fs.readFileSync(src, "utf8");
    for (const [a, b] of swaps) text = text.split(a).join(b);
    fs.writeFileSync(dest, text);
    console.log(path.relative(root, dest));
  }
}

walk(from);
