// Server-side entry point: getDict("en" | "zh-CN" | "zh-TW" | "nl" | "de" | "fr" | "ko" | "ja" | "es" | "pt-BR"). Don't
// import this from a client component (it would ship every language to the
// browser): pass the slice a client component needs as a prop, or use
// LocaleProvider for the nav.

import { en, type Dict } from "./en";
import { zhCN } from "./zh-CN";
import { zhTW } from "./zh-TW";
import { nl } from "./nl";
import { de } from "./de";
import { fr } from "./fr";
import { ko } from "./ko";
import { ja } from "./ja";
import { es } from "./es";
import { ptBR } from "./pt-BR";
import type { Locale } from "./config";

export type { Dict } from "./en";
export { fmt, segmentSpace, dutchSpace, withSuffix } from "./helpers";
export * from "./config";

const DICTS: Record<Locale, Dict> = { en, "zh-CN": zhCN, "zh-TW": zhTW, nl, de, fr, ko, ja, es, "pt-BR": ptBR };

export function getDict(locale: Locale): Dict {
  return DICTS[locale];
}
