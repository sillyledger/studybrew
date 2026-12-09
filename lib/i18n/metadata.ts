import type { Metadata } from "next";
import { getDict } from "./index";
import { languageAlternates, zhPath, type Locale } from "./config";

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
  };
}

/**
 * hreflang links between the English page at `path` and its /zh twin. Use on
 * both versions so each one points at itself and at the other.
 * `self` adds a canonical link, used on the /zh pages.
 */
export function pageAlternates(path: string, self?: Locale): NonNullable<Metadata["alternates"]> {
  return {
    ...(self ? { canonical: self === "zh-CN" ? zhPath(path) : path } : {}),
    languages: languageAlternates(path),
  };
}
