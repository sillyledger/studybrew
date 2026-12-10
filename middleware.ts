import { NextResponse, type NextRequest } from "next/server";
import { localeFromCookieHeader, ZH_PREFIX } from "@/lib/i18n/config";

// Sends first-time visitors to "/" over to "/zh" when they probably read
// Chinese. It only ever looks at "/" (see `matcher`): every other English URL
// is served exactly as before.
//
// Order of decisions on "/":
//  1. Bots and link-preview fetchers: never redirected (crawlers must see the
//     English page, and so must share previews).
//  2. The language toggle's last valid cookie wins over everything: "en" stays, "zh-CN" goes to /zh.
//  3. No cookie: redirect only a real first visit (a page load, not a prefetch,
//     not a click from another studybrew.co page) whose browser prefers
//     Simplified Chinese, or whose country (Vercel's header) is China.
export const config = { matcher: ["/"] };

// User agents of crawlers, link-preview fetchers and tools. An empty UA is
// treated the same way: it isn't a person with a browser.
const BOT_UA =
  /bot|crawl|spider|slurp|mediapartners|facebookexternalhit|embedly|preview|pinterest|whatsapp|telegram|skype|lighthouse|pagespeed|headless|curl|wget|python-requests|go-http-client/i;

/** True when the browser's most-preferred language is Simplified Chinese (zh, zh-CN, zh-SG, zh-Hans). */
function prefersSimplifiedChinese(acceptLanguage: string | null): boolean {
  if (!acceptLanguage) return false;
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
  // Traditional Chinese (zh-TW, zh-HK, zh-MO, zh-Hant) has no site yet: stay on English.
  return ranked.length > 0 && /^zh(-(cn|sg|hans(-[a-z]+)?))?$/.test(ranked[0].tag);
}

/** A prefetch, a client-side navigation, or a click from another page of this site. */
function isInternalNavigation(req: NextRequest): boolean {
  const h = req.headers;
  if (h.get("rsc") || h.get("next-router-prefetch") || h.get("next-router-state-tree")) return true;
  if ((h.get("purpose") ?? h.get("sec-purpose") ?? "").includes("prefetch")) return true;
  const mode = h.get("sec-fetch-mode");
  if (mode && mode !== "navigate") return true;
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

  const choice = localeFromCookieHeader(req.headers.get("cookie"));
  let toChinese: boolean;
  if (choice === "en") toChinese = false;
  else if (choice === "zh-CN") toChinese = true;
  else {
    toChinese =
      !isInternalNavigation(req) &&
      (prefersSimplifiedChinese(req.headers.get("accept-language")) ||
        req.headers.get("x-vercel-ip-country")?.toUpperCase() === "CN");
  }
  if (!toChinese) return NextResponse.next();

  const url = req.nextUrl.clone();
  url.pathname = ZH_PREFIX;
  const res = NextResponse.redirect(url, 307);
  // The answer depends on who is asking: never let a shared cache reuse it.
  res.headers.set("Cache-Control", "private, no-store");
  res.headers.set("Vary", "Accept-Language, Cookie");
  return res;
}
