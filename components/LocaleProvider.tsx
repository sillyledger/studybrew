"use client";

// Gives the nav (client components) the current language and its text. The
// layout of each language passes only that language's slice, so English pages
// never receive Chinese text and the other way round.

import { createContext, useContext } from "react";
import type { Dict } from "@/lib/i18n/en";
import type { Locale } from "@/lib/i18n/config";
import type { MenuText } from "@/lib/i18n/helpers";

export type LocaleValue = {
  locale: Locale;
  nav: Dict["nav"];
  menu: Record<string, MenuText>;
  previews: Dict["previews"];
  /** Labels of the tutor folder picture, shared with /for/tutors. */
  tutorPicture: Dict["pictureLabels"]["tutor"];
};

const LocaleContext = createContext<LocaleValue | null>(null);

export function LocaleProvider({ children, ...value }: LocaleValue & { children: React.ReactNode }) {
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocaleText(): LocaleValue {
  const value = useContext(LocaleContext);
  if (!value) throw new Error("useLocaleText must be used inside <LocaleProvider> (see app/(en)/layout.tsx).");
  return value;
}
