// Small helpers for reading dictionary text. Pure and client-safe.

import type { MenuItem } from "@/lib/site-menus";
import { localizeHref, type Locale } from "./config";

/** Fill {name} placeholders: fmt("Save up to {n} words", { n: 100 }). */
export function fmt(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (m, key: string) => (key in vars ? String(vars[key]) : m));
}

/** A browser title: the page's own title, then a "| …" suffix, always with one space between.
 *  Japanese line-break marks (zero-width spaces) don't belong in a title. */
export function withSuffix(title: string, suffix: string): string {
  return `${title.trimEnd()} ${suffix.trimStart()}`.replace(/\u200b/g, "");
}

/** Gap between pieces of one sentence. Chinese and Japanese need none; English, Dutch, German, French, Korean, Spanish and Portuguese do. */
export function segmentSpace(locale: Locale): string {
  return locale === "zh-CN" || locale === "zh-TW" || locale === "ja" ? "" : " ";
}

/**
 * Gap before a separate UI label (a Soon pill, a second line under a title).
 * English layouts already carry their own gap; Dutch, German, French, Korean, Japanese, Spanish and Portuguese need a text space so
 * screen readers and copied text do not glue the two pieces together.
 */
export function dutchSpace(locale: Locale): string {
  return locale === "nl" || locale === "de" || locale === "fr" || locale === "ko" || locale === "ja" || locale === "es" || locale === "pt-BR" ? " " : "";
}

export type MenuText = { title: string; line: string; previewText: string; previewLink: string };

/** A menu item with its text in `locale` and its link pointing at that locale's page. */
export function localizeMenuItem(
  item: MenuItem,
  locale: Locale,
  menu: Record<string, MenuText>,
): MenuItem {
  // An empty string means "not translated yet": keep the English text instead of showing a blank.
  const text = Object.fromEntries(Object.entries(menu[item.slug] ?? {}).filter(([, v]) => v !== ""));
  return { ...item, ...text, href: localizeHref(locale, item.href) };
}
