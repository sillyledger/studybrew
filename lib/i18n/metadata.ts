import type { Metadata } from "next";
import { getDict, withSuffix } from "./index";
import { isPublicLocale, languageAlternates, localizedPath, type Locale } from "./config";

/** The site-wide metadata of a root layout (title, description, share defaults). */
export function rootMetadata(locale: Locale): Metadata {
  const t = getDict(locale).site;
  return {
    metadataBase: new URL("https://studybrew.co"),
    title: t.title,
    description: t.description,
    // Share previews. og:title and og:description follow each page's own title
    // and description (Next fills them in), and "./" makes og:url the page's own
    // URL. The image is app/opengraph-image.tsx unless a route has its own
    // (share images stay in English in every language).
    openGraph: {
      siteName: "Study Brew",
      type: "website",
      locale: t.ogLocale,
      url: "./",
    },
    twitter: {
      card: "summary_large_image",
    },
    // Every page of a hidden language inherits this.
    ...(isPublicLocale(locale) ? {} : { robots: { index: false, follow: false } }),
  };
}

/**
 * hreflang links between the English page at `path` and its /zh and /zh-tw
 * twins. Use on all three versions so each one points at itself and at the
 * others. `self` adds a canonical link, used on the translated pages. Pages in a
 * hidden language only get the canonical, no hreflang.
 */
export function pageAlternates(path: string, self?: Locale): NonNullable<Metadata["alternates"]> {
  if (self && !isPublicLocale(self)) return { canonical: localizedPath(self, path) };
  return {
    ...(self ? { canonical: localizedPath(self, path) } : {}),
    languages: languageAlternates(path),
  };
}

/** The browser title of a 404 page, in the page's language. */
export function notFoundMetadata(locale: Locale): Metadata {
  return { title: withSuffix(getDict(locale).notFound.title, "| Study Brew") };
}
