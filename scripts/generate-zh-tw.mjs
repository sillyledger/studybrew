// One-off generator for lib/i18n/zh-TW.ts.
//
// Converts every string in the Simplified site dictionary with OpenCC s2twp
// and writes the same nested shape as `Dict`. It never writes en.ts or
// zh-CN.ts. Taiwan wording is reviewed in the output afterwards.

import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import * as OpenCC from "opencc-js";

const root = path.resolve(import.meta.dirname, "..");
const sourcePath = path.join(root, "lib/i18n/zh-CN.ts");
const outPath = path.join(root, "lib/i18n/zh-TW.ts");

const source = fs.readFileSync(sourcePath, "utf8");
const js = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;

const mod = { exports: {} };
new Function("exports", "require", "module", js)(mod.exports, () => ({}), mod);
const zhCN = mod.exports.zhCN;
if (!zhCN || typeof zhCN !== "object") throw new Error("zh-CN.ts did not export zhCN");

const convert = OpenCC.Converter({ from: "cn", to: "twp" });

function walk(value, at) {
  if (typeof value === "string") return convert(value);
  // Numbers, booleans and nulls are data, not copy: keep them as they are.
  if (value === null || typeof value === "number" || typeof value === "boolean") return value;
  if (Array.isArray(value)) return value.map((item, i) => walk(item, `${at}[${i}]`));
  if (typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, walk(item, `${at}.${key}`)]));
  }
  throw new Error(`Unsupported value at ${at}`);
}

const converted = walk(zhCN, "zhCN");
const header = `// Traditional Chinese (繁體中文, Taiwan wording) for the site.
// Generated from zh-CN.ts with OpenCC s2twp, then reviewed for Taiwan terms.
// Shape must stay identical to en.ts (Dict).

import type { Dict } from "./en";

export const zhTW: Dict = `;

fs.writeFileSync(outPath, `${header}${JSON.stringify(converted, null, 2)};\n`);
console.log(`Wrote ${path.relative(root, outPath)}`);
