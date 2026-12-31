import { NextResponse, type NextRequest } from "next/server";
import {
  localeFromLanguage,
  localeFromCookieHeader,
  DE_PREFIX,
  ES_PREFIX,
  FR_PREFIX,
  JA_PREFIX,
  KO_PREFIX,
  NL_PREFIX,
  PT_PREFIX,
  SPANISH_COUNTRIES,
  TW_PREFIX,
  ZH_PREFIX,
  isPublicLocale,
  type Locale,
} from "@/lib/i18n/config";

// Sends first-time visitors to "/" over to "/zh", "/zh-tw", "/nl", "/de", "/fr", "/ko", "/ja", "/es" or "/pt-br" when they
// probably read one of those languages. It only ever looks at "/" (see
// `matcher`): every other English URL is served exactly as before.
//
// Order of decisions on "/":
//  1. Bots and link-preview fetchers: never redirected (crawlers must see the
//     English page, and so must share previews).
//  2. The language picker's last valid cookie wins over everything: "en" stays,
//     "zh-CN" goes to /zh, "zh-TW" to /zh-tw, "nl" to /nl, "de" to /de,
//     "fr" to /fr, "ko" to /ko, "ja" to /ja, "es" to /es
//     and "pt-BR" to /pt-br.
//  3. No cookie: redirect only a real first visit (a page load, not a prefetch,
//     not a click from another studybrew.co page) whose browser prefers one of
//     those languages, or whose country (Vercel's header) is China, Taiwan,
//     Hong Kong, Macao, the Netherlands, Germany, Austria, France, South Korea, Japan, Spain
//     or a Spanish-speaking country of the Americas (SPANISH_COUNTRIES), or Brazil. Portugal, Belgium and
//     Switzerland are not redirected by country. The browser comes before the
//     country, so a Dutch-first browser in Germany goes to /nl. English is the
//     exception: an English-first browser follows the country.
export const config = { matcher: ["/"] };

// User agents of crawlers, link-preview fetchers and tools. An empty UA is
// treated the same way: it isn't a person with a browser.
const BOT_UA =
  /bot|crawl|spider|slurp|mediapartners|facebookexternalhit|embedly|preview|pinterest|whatsapp|telegram|skype|lighthouse|pagespeed|headless|curl|wget|python-requests|go-http-client/i;

/** The locale of the browser's most-preferred language, when we have a site for it. */
function preferredLocale(acceptLanguage: string | null): Locale | null {
  if (!acceptLanguage) return null;
  const ranked = acceptLanguage
    .split(",")
    .map((part, index) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      const quality = q ? Number.parseFloat(q.slice(2)) : 1;
      return { tag: tag.toLowerCase(), quality: Number.isNaN(quality) ? 0 : quality, index };
    })
    .filter((l) => l.tag && l.tag !== "*" && l.quality > 0)
    .sort((a, b) => b.quality - a.quality || a.index - b.index);
  // Only the top preference decides, not a language further down the list.
  return localeFromLanguage(ranked[0]?.tag ?? null);
}

/** A prefetch, a client-side navigation, or a click from another page of this site. */
function isInternalNavigation(req: NextRequest): boolean {
  const h = req.headers;
  if (h.get("rsc") || h.get("next-router-prefetch") || h.get("next-router-state-tree")) return true;
  if ((h.get("purpose") ?? h.get("sec-purpose") ?? "").includes("prefetch")) return true;
  const mode = h.get("sec-fetch-mode");
  if (mode && mode !== "navigate") return true;
  // Kids pages send no referer (next.config.js), but the browser still says this.
  if (h.get("sec-fetch-site") === "same-origin") return true;
  const referer = h.get("referer");
  if (referer) {
    try {
      if (new URL(referer).host === h.get("host")) return true;
    } catch {
      // A malformed referer counts as no referer.
    }
  }
  return false;
}

export function middleware(req: NextRequest) {
  if (req.method !== "GET" && req.method !== "HEAD") return NextResponse.next();

  const ua = req.headers.get("user-agent") ?? "";
  if (!ua || BOT_UA.test(ua)) return NextResponse.next();

  // A hidden language is never redirected to.
  const cookie = localeFromCookieHeader(req.headers.get("cookie"));
  const choice = cookie && isPublicLocale(cookie) ? cookie : null;
  let target: Locale = "en";
  if (choice) {
    target = choice;
  } else if (!isInternalNavigation(req)) {
    const browser = preferredLocale(req.headers.get("accept-language"));
    const country = req.headers.get("x-vercel-ip-country")?.toUpperCase();
    if (browser) target = browser;
    else if (country === "CN") target = "zh-CN";
    else if (country === "TW" || country === "HK" || country === "MO") target = "zh-TW";
    else if (country === "NL") target = "nl";
    else if (country === "DE" || country === "AT") target = "de";
    else if (country === "FR") target = "fr";
    else if (country === "KR") target = "ko";
    else if (country === "JP") target = "ja";
    else if (country && SPANISH_COUNTRIES.has(country)) target = "es";
    else if (country === "BR") target = "pt-BR";
  }
  if (target === "en") return NextResponse.next();

  const url = req.nextUrl.clone();
  url.pathname = target === "nl" ? NL_PREFIX : target === "de" ? DE_PREFIX : target === "fr" ? FR_PREFIX : target === "ko" ? KO_PREFIX : target === "ja" ? JA_PREFIX : target === "es" ? ES_PREFIX : target === "pt-BR" ? PT_PREFIX : target === "zh-TW" ? TW_PREFIX : ZH_PREFIX;
  const res = NextResponse.redirect(url, 307);
  // The answer depends on who is asking: never let a shared cache reuse it.
  res.headers.set("Cache-Control", "private, no-store");
  res.headers.set("Vary", "Accept-Language, Cookie");
  return res;
}
