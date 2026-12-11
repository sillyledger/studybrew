// Converts Simplified Chinese copy that lives in site data (not in the
// dictionaries) to Taiwan Traditional. Only the roadmap item titles and
// descriptions are stored in Simplified; everything else comes from
// lib/i18n/zh-TW.ts, which is already written in Traditional.
//
// Server only: opencc-js carries large conversion tables, so never import this
// from a client component.

import * as OpenCC from "opencc-js";

/**
 * OpenCC gets the characters right but keeps a few Mainland terms. Same list as
 * the one applied to lib/i18n/zh-TW.ts (scripts/fix-zh-tw-terms.mjs), so the
 * converted data reads like the dictionary around it.
 */
const TERMS: readonly (readonly [RegExp, string])[] = [
  [/單詞/g, "單字"],
  [/郵箱/g, "電子信箱"],
  [/賬號/g, "帳號"],
  [/卡片/g, "單字卡"],
  [/回收站/g, "垃圾桶"],
  [/詞典/g, "字典"],
  [/英語/g, "英文"],
  [/文本/g, "文字"],
  [/短語/g, "片語"],
  [/選中/g, "選取"],
  [/撤銷/g, "復原"],
  [/發送/g, "傳送"],
  [/里(?!程)/g, "裡"],
];

const cache = new Map<string, string>();
let converter: ((text: string) => string) | null = null;

export function toTaiwanTraditional(text: string): string {
  if (!text) return text;
  const hit = cache.get(text);
  if (hit !== undefined) return hit;
  converter ??= OpenCC.Converter({ from: "cn", to: "twp" });
  let converted = converter(text);
  for (const [pattern, replacement] of TERMS) converted = converted.replace(pattern, replacement);
  cache.set(text, converted);
  return converted;
}
