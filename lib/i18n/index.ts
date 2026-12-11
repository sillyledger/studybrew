// Server-side entry point: getDict("en" | "zh-CN" | "zh-TW"). Don't import this
// from a client component (it would ship every language to the browser): pass
// the slice a client component needs as a prop, or use LocaleProvider for the nav.

import { en, type Dict } from "./en";
import { zhCN } from "./zh-CN";
import { zhTW } from "./zh-TW";
import type { Locale } from "./config";

export type { Dict } from "./en";
export { fmt } from "./helpers";
export * from "./config";

const DICTS: Record<Locale, Dict> = { en, "zh-CN": zhCN, "zh-TW": zhTW };

export function getDict(locale: Locale): Dict {
  return DICTS[locale];
}
