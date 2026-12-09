// Server-side entry point: getDict("en" | "zh-CN"). Don't import this from a
// client component (it would ship both languages to the browser): pass the
// slice a client component needs as a prop, or use LocaleProvider for the nav.

import { en, type Dict } from "./en";
import { zhCN } from "./zh-CN";
import type { Locale } from "./config";

export type { Dict } from "./en";
export { fmt } from "./helpers";
export * from "./config";

const DICTS: Record<Locale, Dict> = { en, "zh-CN": zhCN };

export function getDict(locale: Locale): Dict {
  return DICTS[locale];
}
