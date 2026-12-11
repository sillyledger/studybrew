// One-off generator for app/(tw)/zh-tw/**: mirrors every route under app/(zh)/zh
// with the Traditional locale. The page bodies are shared components that take a
// locale, so a route file only carries metadata and the locale prop.
//
// Not a build step: run it once, review the output, commit it.

import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const from = path.join(root, "app/(zh)");
const to = path.join(root, "app/(tw)");

// Written by hand, not copied: the root layout differs enough to be clearer alone.
const SKIP = new Set(["layout.tsx"]);

const swaps = [
  ['"zh-CN"', '"zh-TW"'],
  ['lang="zh-CN"', 'lang="zh-TW"'],
  ['"/zh"', '"/zh-tw"'],
  ["zh_CN", "zh_TW"],
  ["https://studybrew.co/zh/", "https://studybrew.co/zh-tw/"],
  // The only Simplified copy left inline in a route file.
  ['"找不到这个人物 | Study Brew"', '"找不到這個人物 | Study Brew"'],
  ["| Study Brew 故事`", "| Study Brew 故事`"],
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
    // app/(zh)/zh/... -> app/(tw)/zh-tw/...
    const outRel = rel.startsWith("zh/") || rel.startsWith("zh" + path.sep)
      ? rel.replace(/^zh/, "zh-tw")
      : rel;
    const dest = path.join(to, outRel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    let text = fs.readFileSync(src, "utf8");
    for (const [a, b] of swaps) text = text.split(a).join(b);
    fs.writeFileSync(dest, text);
    console.log(path.relative(root, dest));
  }
}

walk(from);
