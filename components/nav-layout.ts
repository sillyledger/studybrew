// Where the header switches from the phone/tablet layout (logo, language, menu
// button) to the full nav. The full nav has to fit the longest labels of each
// language with room to breathe, so Dutch needs more width than Chinese.
// Measured widths (px, font unchanged): logo 221, nav items en 516 / nl 561 /
// zh 346, buttons + language en 303 / nl 359 / zh 276, plus 24px page padding
// and at least 24px between the three groups.
//
// `wide` is where the header gets its full side padding: later for Spanish, whose
// labels are the longest.
//
// Tailwind only generates classes it finds as whole strings, so each variant is
// spelled out here instead of being built from the number.

import type { Locale } from "@/lib/i18n/config";

export const FULL_NAV_MIN_WIDTH: Record<Locale, number> = {
  en: 1280,
  nl: 1360,
  de: 1360,
  fr: 1360,
  ko: 1280,
  ja: 1280,
  es: 1400,
  "pt-BR": 1360,
  "zh-CN": 1024,
  "zh-TW": 1024,
};

export const NAV_AT: Record<Locale, { flex: string; hidden: string; block: string; px: string; wide: string; gap: string }> = {
  en: { flex: "min-[1280px]:flex", hidden: "min-[1280px]:hidden", block: "min-[1280px]:block", px: "min-[1280px]:px-6", wide: "min-[1440px]:px-14", gap: "min-[1280px]:gap-6" },
  nl: { flex: "min-[1360px]:flex", hidden: "min-[1360px]:hidden", block: "min-[1360px]:block", px: "min-[1360px]:px-6", wide: "min-[1440px]:px-14", gap: "min-[1360px]:gap-6" },
  de: { flex: "min-[1360px]:flex", hidden: "min-[1360px]:hidden", block: "min-[1360px]:block", px: "min-[1360px]:px-6", wide: "min-[1440px]:px-14", gap: "min-[1360px]:gap-6" },
  fr: { flex: "min-[1360px]:flex", hidden: "min-[1360px]:hidden", block: "min-[1360px]:block", px: "min-[1360px]:px-6", wide: "min-[1440px]:px-14", gap: "min-[1360px]:gap-6" },
  ko: { flex: "min-[1280px]:flex", hidden: "min-[1280px]:hidden", block: "min-[1280px]:block", px: "min-[1280px]:px-6", wide: "min-[1440px]:px-14", gap: "min-[1280px]:gap-6" },
  ja: { flex: "min-[1280px]:flex", hidden: "min-[1280px]:hidden", block: "min-[1280px]:block", px: "min-[1280px]:px-6", wide: "min-[1440px]:px-14", gap: "min-[1280px]:gap-6" },
  es: { flex: "min-[1400px]:flex", hidden: "min-[1400px]:hidden", block: "min-[1400px]:block", px: "min-[1400px]:px-6", wide: "min-[1536px]:px-14", gap: "min-[1400px]:gap-6" },
  "pt-BR": { flex: "min-[1360px]:flex", hidden: "min-[1360px]:hidden", block: "min-[1360px]:block", px: "min-[1360px]:px-6", wide: "min-[1440px]:px-14", gap: "min-[1360px]:gap-6" },
  "zh-CN": { flex: "min-[1024px]:flex", hidden: "min-[1024px]:hidden", block: "min-[1024px]:block", px: "min-[1024px]:px-6", wide: "min-[1440px]:px-14", gap: "min-[1024px]:gap-6" },
  "zh-TW": { flex: "min-[1024px]:flex", hidden: "min-[1024px]:hidden", block: "min-[1024px]:block", px: "min-[1024px]:px-6", wide: "min-[1440px]:px-14", gap: "min-[1024px]:gap-6" },
};
