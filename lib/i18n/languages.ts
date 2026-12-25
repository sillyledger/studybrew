// The language picker is driven by this one list. Add a row here (with a
// `locale` and `status: "live"` once its pages ship) and the button, menu,
// keyboard order and "Coming soon" section all follow without layout changes.
//
// Names are written in their own language and never translated. The English
// name is the small muted line under the Chinese names and the soon rows.

import { DE_PREFIX, ES_PREFIX, FR_PREFIX, JA_PREFIX, KO_PREFIX, NL_PREFIX, PT_PREFIX, TW_PREFIX, ZH_PREFIX, type Locale } from "./config";

export type LanguageStatus = "live" | "soon";

export type LanguageOption = {
  /** Short code shown on the picker button. */
  code: string;
  /** Name in its own language. */
  name: string;
  /** English name, shown under the Chinese names and on the disabled rows. */
  englishName: string;
  /** Locale to switch to. Null while the language has no pages yet. */
  locale: Locale | null;
  /** Root path prefix of this language on the site. */
  prefix: string;
  /** BCP 47 tag used for lang / hrefLang on the live rows. */
  lang: string;
  status: LanguageStatus;
};

export const LANGUAGES: readonly LanguageOption[] = [
  {
    code: "EN",
    name: "English",
    englishName: "",
    locale: "en",
    prefix: "/",
    lang: "en",
    status: "live",
  },
  {
    code: "简体",
    name: "简体中文",
    englishName: "Simplified Chinese",
    locale: "zh-CN",
    prefix: ZH_PREFIX,
    lang: "zh-Hans",
    status: "live",
  },
  {
    code: "繁體",
    name: "繁體中文",
    englishName: "Traditional Chinese",
    locale: "zh-TW",
    prefix: TW_PREFIX,
    lang: "zh-Hant-TW",
    status: "live",
  },
  {
    code: "NL",
    name: "Nederlands",
    englishName: "Dutch",
    locale: "nl",
    prefix: NL_PREFIX,
    lang: "nl",
    status: "live",
  },
  {
    code: "DE",
    name: "Deutsch",
    englishName: "German",
    locale: "de",
    prefix: DE_PREFIX,
    lang: "de",
    status: "live",
  },
  {
    code: "FR",
    name: "Français",
    englishName: "French",
    locale: "fr",
    prefix: FR_PREFIX,
    lang: "fr",
    status: "live",
  },
  {
    code: "KO",
    name: "한국어",
    englishName: "Korean",
    locale: "ko",
    prefix: KO_PREFIX,
    lang: "ko",
    status: "live",
  },
  {
    code: "JA",
    name: "日本語",
    englishName: "Japanese",
    locale: "ja",
    prefix: JA_PREFIX,
    lang: "ja",
    status: "live",
  },
  {
    code: "ES",
    name: "Español",
    englishName: "Spanish",
    locale: "es",
    prefix: ES_PREFIX,
    lang: "es",
    status: "live",
  },
  {
    code: "PT",
    name: "Português (Brasil)",
    englishName: "Brazilian Portuguese",
    locale: "pt-BR",
    prefix: PT_PREFIX,
    lang: "pt-BR",
    status: "live",
  },
];

export const LIVE_LANGUAGES = LANGUAGES.filter(
  (language): language is LanguageOption & { locale: Locale } => language.status === "live"
);

export const SOON_LANGUAGES = LANGUAGES.filter((language) => language.status === "soon");
