// Locale basics. Pure functions only: safe to import from client components
// and from middleware. The dictionaries themselves live in en.ts and zh-CN.ts
// and are only read through getDict() (lib/i18n/index.ts), on the server.

export type Locale = "en" | "zh-CN";

export const DEFAULT_LOCALE: Locale = "en";

/** Cookie set by the language toggle. "en" or "zh-CN". It beats auto-detection. */
export const LOCALE_COOKIE = "sb-lang";

export function isLocale(value: unknown): value is Locale {
  return value === "en" || value === "zh-CN";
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

/** URL prefix of the Chinese site. English pages have no prefix. */
export const ZH_PREFIX = "/zh";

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
];

export function localeFromPathname(pathname: string | null | undefined): Locale {
  return pathname === ZH_PREFIX || pathname?.startsWith(`${ZH_PREFIX}/`) ? "zh-CN" : "en";
}

/** "/zh" -> "/", "/zh/pricing" -> "/pricing", anything else unchanged. */
export function stripLocale(pathname: string): string {
  if (pathname === ZH_PREFIX) return "/";
  if (pathname.startsWith(`${ZH_PREFIX}/`)) return pathname.slice(ZH_PREFIX.length);
  return pathname;
}

/** "/" -> "/zh", "/pricing" -> "/zh/pricing". */
export function zhPath(path: string): string {
  return path === "/" ? ZH_PREFIX : `${ZH_PREFIX}${path}`;
}


/** True when this English path has a /zh twin, including story detail pages. */
export function hasChineseVersion(path: string): boolean {
  if (ZH_PAGES.includes(path)) return true;
  // Free English decks: one route each, generated for both locales.
  if (path.startsWith("/flashcards/english/")) return true;
  // Help articles and topic pages: one route each, generated for both locales.
  if (path.startsWith("/help/")) return true;
  // Story and character detail pages: one route each, generated for both locales.
  if (path.startsWith("/stories/characters/")) return true;
  if (path.startsWith("/stories/story-valley/")) return true;
  return path.startsWith("/stories/");
}

/**
 * The href to use for an internal link on a page in `locale`. English never
 * changes. Chinese gets the /zh version when there is one (hash and query kept).
 */
export function localizeHref(locale: Locale, href: string): string {
  if (locale === "en" || !href.startsWith("/")) return href;
  const cut = href.search(/[?#]/);
  const path = cut === -1 ? href : href.slice(0, cut);
  const rest = cut === -1 ? "" : href.slice(cut);
  return hasChineseVersion(path) ? `${zhPath(path)}${rest}` : href;
}

/** Where the language toggle sends you: the matching page when one exists, otherwise the current page. */
export function togglePath(target: Locale, pathname: string): string {
  if (target === "en") return stripLocale(pathname);
  const path = stripLocale(pathname);
  return hasChineseVersion(path) ? zhPath(path) : path;
}

/** `alternates.languages` for Next metadata: hreflang links between the two versions. */
export function languageAlternates(path: string): Record<string, string> {
  return { en: path, "zh-CN": zhPath(path), "x-default": path };
}
