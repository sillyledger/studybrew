// Locale basics. Pure functions only: safe to import from client components
// and from middleware. The dictionaries themselves live in en.ts, zh-CN.ts,
// zh-TW.ts, nl.ts, de.ts, fr.ts, ko.ts, ja.ts, es.ts and pt-BR.ts and are only read through getDict() (lib/i18n/index.ts),
// on the server.
export type Locale = "en" | "zh-CN" | "zh-TW" | "nl" | "de" | "fr" | "ko" | "ja" | "es" | "pt-BR";

/**
 * Locales whose pages exist but are not public yet: "Coming soon" in the
 * picker, noindex, not in the sitemap or hreflang, and never redirected to.
 * To launch one: remove it here, make it live in languages.ts, add it to
 * localeFromLanguage() and languageAlternates() below, app/sitemap.ts and
 * middleware.ts.
 */
export const HIDDEN_LOCALES: readonly Locale[] = [];

export function isPublicLocale(locale: Locale): boolean {
  return !HIDDEN_LOCALES.includes(locale);
}

export const DEFAULT_LOCALE: Locale = "en";

/** Cookie set by the language picker. "en", "zh-CN", "zh-TW", "nl", "de", "fr", "ko", "ja", "es" or "pt-BR". It beats auto-detection. */
export const LOCALE_COOKIE = "sb-lang";

export function isLocale(value: unknown): value is Locale {
  return value === "en" || value === "zh-CN" || value === "zh-TW" || value === "nl" || value === "de" || value === "fr" || value === "ko" || value === "ja" || value === "es" || value === "pt-BR";
}

export function isChineseLocale(locale: Locale): boolean {
  return locale === "zh-CN" || locale === "zh-TW";
}

/**
 * Older releases wrote a host-only cookie, so a request can carry two sb-lang
 * values. Use the last valid one in the header, not the first.
 */
export function localeFromCookieHeader(cookieHeader: string | null | undefined): Locale | null {
  if (!cookieHeader) return null;
  let found: Locale | null = null;
  for (const part of cookieHeader.split(";")) {
    const separator = part.indexOf("=");
    if (separator === -1 || part.slice(0, separator).trim() !== LOCALE_COOKIE) continue;
    const value = part.slice(separator + 1).trim();
    if (isLocale(value)) found = value;
  }
  return found;
}

/** The locale a browser asks for, from one Accept-Language header. */
export function localeFromLanguage(header: string | null | undefined): Locale | null {
  if (!header) return null;
  for (const entry of header.split(",")) {
    const tag = entry.split(";")[0]?.trim().toLowerCase() ?? "";
    if (!tag) continue;
    // Taiwan, Hong Kong, Macao and any explicit Traditional tag.
    if (/^zh-(?:tw|hk|mo|hant)(?:-[a-z]+)?$/.test(tag)) return "zh-TW";
    if (/^zh(?:-(?:cn|sg|hans(?:-[a-z]+)?))?$/.test(tag)) return "zh-CN";
    if (/^nl(?:-[a-z]+)?$/.test(tag)) return "nl";
    if (/^de(?:-[a-z]+)?$/.test(tag)) return "de";
    if (/^fr(?:-[a-z]+)?$/.test(tag)) return "fr";
    if (/^ko(?:-[a-z]+)?$/.test(tag)) return "ko";
    if (/^ja(?:-[a-z]+)?$/.test(tag)) return "ja";
    // es-ES, es-MX and also es-419, the tag Chrome uses for Latin America.
    if (/^es(?:-[a-z0-9]+)*$/.test(tag)) return "es";
    // Any Portuguese (pt, pt-BR, pt-PT): Brazilian Portuguese is the one we have.
    if (/^pt(?:-[a-z0-9]+)*$/.test(tag)) return "pt-BR";
  }
  return null;
}

/** URL prefix of the Simplified Chinese site. English pages have no prefix. */
export const ZH_PREFIX = "/zh";

/** URL prefix of the Traditional Chinese site. */
export const TW_PREFIX = "/zh-tw";

/** URL prefix of the Dutch site. */
export const NL_PREFIX = "/nl";

/** URL prefix of the German site. */
export const DE_PREFIX = "/de";

/** URL prefix of the French site. */
export const FR_PREFIX = "/fr";

/** URL prefix of the Korean site. */
export const KO_PREFIX = "/ko";

/** URL prefix of the Japanese site. */
export const JA_PREFIX = "/ja";

/** URL prefix of the Spanish site. */
export const ES_PREFIX = "/es";

/** URL prefix of the Brazilian Portuguese site. */
export const PT_PREFIX = "/pt-br";

/**
 * Countries that get Spanish by default: Spain, Mexico and the Spanish-speaking countries of
 * Central America, South America and the Caribbean. Puerto Rico counts too; the rest of the United States does not, and Brazil gets Portuguese. The app
 * has the same list in lib/i18n/detect.ts.
 */
export const SPANISH_COUNTRIES: ReadonlySet<string> = new Set([
  "ES", "MX", "GT", "SV", "HN", "NI", "CR", "PA", "CO", "VE", "EC", "PE", "BO", "CL", "AR", "UY", "PY", "CU", "DO", "PR",
]);

/**
 * English paths that have a Chinese version under /zh. A link to anything else
 * stays on the English page (even from a Chinese page), so add a path here the
 * day its Chinese page ships and every nav, footer and menu link follows.
 */
export const ZH_PAGES: readonly string[] = [
  "/",
  "/about",
  "/beta",
  "/checkout",
  "/contact",
  "/demo",
  "/flashcards",
  "/for/learners",
  "/for/mainland-china",
  "/for/parents",
  "/for/students",
  "/for/tutors",
  "/practice",
  "/practice/minimal-pairs",
  "/practice/tongue-twisters",
  "/practice/word-game",
  "/help",
  "/pricing",
  "/product",
  "/product/dictionary",
  "/product/flashcards",
  "/product/notes-and-import",
  "/product/stories-and-reads",
  "/product/tap-a-word",
  "/product/words-and-review",
  "/roadmap",
  "/stories",
  "/stories/characters",
  "/stories/story-valley",
  "/topics",
  "/topics/echo-room",
  "/waitlist/confirm",
];

/** Paths that are indexed and get hreflang links and sitemap alternates. */
export const ZH_INDEXED_PAGES: readonly string[] = [
  "/",
  "/about",
  "/contact",
  "/demo",
  "/flashcards",
  "/for/learners",
  "/for/mainland-china",
  "/for/parents",
  "/for/students",
  "/for/tutors",
  "/practice",
  "/practice/minimal-pairs",
  "/practice/tongue-twisters",
  "/practice/word-game",
  "/help",
  "/pricing",
  "/product",
  "/product/dictionary",
  "/product/flashcards",
  "/product/notes-and-import",
  "/product/stories-and-reads",
  "/product/tap-a-word",
  "/product/words-and-review",
  "/roadmap",
  "/stories",
  "/stories/characters",
  "/stories/story-valley",
  "/topics",
  "/topics/echo-room",
];

/**
 * The Traditional site mirrors the Simplified one page for page, so it reuses
 * the same lists. Kept as its own names so a page that ships in one script
 * before the other can be split out without touching call sites.
 */
export const TW_PAGES: readonly string[] = ZH_PAGES;
export const TW_INDEXED_PAGES: readonly string[] = ZH_INDEXED_PAGES;
export const NL_PAGES: readonly string[] = ZH_PAGES;
export const NL_INDEXED_PAGES: readonly string[] = ZH_INDEXED_PAGES;
export const DE_INDEXED_PAGES: readonly string[] = ZH_INDEXED_PAGES;
export const FR_INDEXED_PAGES: readonly string[] = ZH_INDEXED_PAGES;
export const KO_INDEXED_PAGES: readonly string[] = ZH_INDEXED_PAGES;
export const JA_INDEXED_PAGES: readonly string[] = ZH_INDEXED_PAGES;
export const ES_INDEXED_PAGES: readonly string[] = ZH_INDEXED_PAGES;
export const PT_INDEXED_PAGES: readonly string[] = ZH_INDEXED_PAGES;

export function localeFromPathname(pathname: string | null | undefined): Locale {
  if (pathname === PT_PREFIX || pathname?.startsWith(`${PT_PREFIX}/`)) return "pt-BR";
  if (pathname === ES_PREFIX || pathname?.startsWith(`${ES_PREFIX}/`)) return "es";
  if (pathname === JA_PREFIX || pathname?.startsWith(`${JA_PREFIX}/`)) return "ja";
  if (pathname === KO_PREFIX || pathname?.startsWith(`${KO_PREFIX}/`)) return "ko";
  if (pathname === FR_PREFIX || pathname?.startsWith(`${FR_PREFIX}/`)) return "fr";
  if (pathname === DE_PREFIX || pathname?.startsWith(`${DE_PREFIX}/`)) return "de";
  if (pathname === NL_PREFIX || pathname?.startsWith(`${NL_PREFIX}/`)) return "nl";
  if (pathname === TW_PREFIX || pathname?.startsWith(`${TW_PREFIX}/`)) return "zh-TW";
  if (pathname === ZH_PREFIX || pathname?.startsWith(`${ZH_PREFIX}/`)) return "zh-CN";
  return "en";
}

/** "/zh-tw/pricing", "/zh/pricing", "/nl/pricing", "/de/pricing", "/fr/pricing", "/ko/pricing", "/ja/pricing", "/es/pricing" and "/pt-br/pricing" -> "/pricing", else unchanged. */
export function stripLocale(pathname: string): string {
  if (pathname === PT_PREFIX) return "/";
  if (pathname.startsWith(`${PT_PREFIX}/`)) return pathname.slice(PT_PREFIX.length);
  if (pathname === ES_PREFIX) return "/";
  if (pathname.startsWith(`${ES_PREFIX}/`)) return pathname.slice(ES_PREFIX.length);
  if (pathname === JA_PREFIX) return "/";
  if (pathname.startsWith(`${JA_PREFIX}/`)) return pathname.slice(JA_PREFIX.length);
  if (pathname === KO_PREFIX) return "/";
  if (pathname.startsWith(`${KO_PREFIX}/`)) return pathname.slice(KO_PREFIX.length);
  if (pathname === FR_PREFIX) return "/";
  if (pathname.startsWith(`${FR_PREFIX}/`)) return pathname.slice(FR_PREFIX.length);
  if (pathname === DE_PREFIX) return "/";
  if (pathname.startsWith(`${DE_PREFIX}/`)) return pathname.slice(DE_PREFIX.length);
  if (pathname === NL_PREFIX) return "/";
  if (pathname.startsWith(`${NL_PREFIX}/`)) return pathname.slice(NL_PREFIX.length);
  if (pathname === TW_PREFIX) return "/";
  if (pathname.startsWith(`${TW_PREFIX}/`)) return pathname.slice(TW_PREFIX.length);
  if (pathname === ZH_PREFIX) return "/";
  if (pathname.startsWith(`${ZH_PREFIX}/`)) return pathname.slice(ZH_PREFIX.length);
  return pathname;
}

/** "/" -> "/zh", "/pricing" -> "/zh/pricing". */
export function zhPath(path: string): string {
  return path === "/" ? ZH_PREFIX : `${ZH_PREFIX}${path}`;
}

/** "/" -> "/zh-tw", "/pricing" -> "/zh-tw/pricing". */
export function twPath(path: string): string {
  return path === "/" ? TW_PREFIX : `${TW_PREFIX}${path}`;
}

/** "/" -> "/nl", "/pricing" -> "/nl/pricing". */
export function nlPath(path: string): string {
  return path === "/" ? NL_PREFIX : `${NL_PREFIX}${path}`;
}

/** "/" -> "/de", "/pricing" -> "/de/pricing". */
export function dePath(path: string): string {
  return path === "/" ? DE_PREFIX : `${DE_PREFIX}${path}`;
}

/** "/" -> "/fr", "/pricing" -> "/fr/pricing". */
export function frPath(path: string): string {
  return path === "/" ? FR_PREFIX : `${FR_PREFIX}${path}`;
}

/** "/" -> "/ko", "/pricing" -> "/ko/pricing". */
export function koPath(path: string): string {
  return path === "/" ? KO_PREFIX : `${KO_PREFIX}${path}`;
}

/** "/" -> "/ja", "/pricing" -> "/ja/pricing". */
export function jaPath(path: string): string {
  return path === "/" ? JA_PREFIX : `${JA_PREFIX}${path}`;
}

/** "/" -> "/es", "/pricing" -> "/es/pricing". */
export function esPath(path: string): string {
  return path === "/" ? ES_PREFIX : `${ES_PREFIX}${path}`;
}

/** "/" -> "/pt-br", "/pricing" -> "/pt-br/pricing". */
export function ptPath(path: string): string {
  return path === "/" ? PT_PREFIX : `${PT_PREFIX}${path}`;
}

/** The URL of `path` in `locale`. English has no prefix. */
export function localizedPath(locale: Locale, path: string): string {
  if (locale === "nl") return nlPath(path);
  if (locale === "de") return dePath(path);
  if (locale === "fr") return frPath(path);
  if (locale === "ko") return koPath(path);
  if (locale === "ja") return jaPath(path);
  if (locale === "es") return esPath(path);
  if (locale === "pt-BR") return ptPath(path);
  if (locale === "zh-CN") return zhPath(path);
  if (locale === "zh-TW") return twPath(path);
  return path;
}

/** True when this English path has a Chinese twin, including story detail pages. */
export function hasChineseVersion(path: string): boolean {
  if (ZH_PAGES.includes(path)) return true;
  // Free English decks: one route each, generated for both locales.
  if (path.startsWith("/flashcards/english/")) return true;
  // Help articles and topic pages: one route each, generated for both locales.
  if (path.startsWith("/help/")) return true;
  // Story and character detail pages: one route each, generated for both locales.
  if (path.startsWith("/stories/characters/")) return true;
  if (path.startsWith("/stories/story-valley/")) return true;
  // Echo Room episode pages: one route each, in every language.
  if (path.startsWith("/topics/echo-room/")) return true;
  return path.startsWith("/stories/");
}

/**
 * The href to use for an internal link on a page in `locale`. English never
 * changes. Chinese, Dutch, German, French, Korean, Japanese, Spanish and Brazilian Portuguese get their own version when there is one (hash and
 * query kept).
 */
export function localizeHref(locale: Locale, href: string): string {
  if (locale === "en" || !href.startsWith("/")) return href;
  const cut = href.search(/[?#]/);
  const path = cut === -1 ? href : href.slice(0, cut);
  const rest = cut === -1 ? "" : href.slice(cut);
  return hasChineseVersion(path) ? `${localizedPath(locale, path)}${rest}` : href;
}

/** Where the language toggle sends you: the matching page when one exists, otherwise the current page. */
export function togglePath(target: Locale, pathname: string): string {
  if (target === "en") return stripLocale(pathname);
  const path = stripLocale(pathname);
  return hasChineseVersion(path) ? localizedPath(target, path) : path;
}

/** `alternates.languages` for Next metadata: hreflang links between the ten versions. */
export function languageAlternates(path: string): Record<string, string> {
  return {
    en: path,
    "zh-Hans": zhPath(path),
    "zh-Hant-TW": twPath(path),
    nl: nlPath(path),
    de: dePath(path),
    fr: frPath(path),
    ko: koPath(path),
    ja: jaPath(path),
    es: esPath(path),
    "pt-BR": ptPath(path),
    "x-default": path,
  };
}
