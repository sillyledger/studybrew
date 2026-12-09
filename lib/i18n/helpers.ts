// Small helpers for reading dictionary text. Pure and client-safe.

import type { MenuItem } from "@/lib/site-menus";
import { localizeHref, type Locale } from "./config";

/** Fill {name} placeholders: fmt("Save up to {n} words", { n: 100 }). */
export function fmt(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (m, key: string) => (key in vars ? String(vars[key]) : m));
}

export type MenuText = { title: string; line: string; previewText: string; previewLink: string };

/** A menu item with its text in `locale` and its link pointing at that locale's page. */
export function localizeMenuItem(
  item: MenuItem,
  locale: Locale,
  menu: Record<string, MenuText>,
): MenuItem {
  return { ...item, ...menu[item.slug], href: localizeHref(locale, item.href) };
}
