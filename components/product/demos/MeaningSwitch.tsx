"use client";

// Simple / Advanced switch for one word, for the "Pick the meaning that fits" section.

import { useState } from "react";
import { getDict, type Locale } from "@/lib/i18n";

const MEANINGS = {
  simple: "to shine with small flashes of light",
  advanced: "to give off small, quick flashes of light; also, to be bright and full of life",
} as const;

type Level = keyof typeof MEANINGS;

export default function MeaningSwitch({ locale = "en" }: { locale?: Locale }) {
  const t = getDict(locale).product.demo.meaningSwitch;
  const [level, setLevel] = useState<Level>("simple");
  return (
    <div className="rounded-[18px] border border-line bg-panel-2 p-6 sm:p-7">
      <div role="radiogroup" aria-label={t.aria} className="inline-flex rounded-[10px] border border-line bg-background p-1">
        {(["simple", "advanced"] as const).map((l) => (
          <button
            key={l}
            type="button"
            role="radio"
            aria-checked={level === l}
            onClick={() => setLevel(l)}
            className={`rounded-[7px] px-4 py-1.5 text-[0.82rem] font-semibold capitalize transition-colors ${
              level === l ? "bg-teal text-teal-ink" : "text-text-muted hover:text-text-primary"
            }`}
          >
            {locale === "en" ? l : t[l]}
          </button>
        ))}
      </div>

      <div className="mt-6 flex items-baseline gap-2.5">
        <span className="text-[1.8rem] font-bold tracking-[-0.02em]">sparkle</span>
        <span className="text-[0.86rem] text-text-muted">{t.verb}</span>
      </div>
      <p aria-live="polite" className="mt-2 min-h-[3.2em] text-[1.05rem] leading-[1.55]">
        {MEANINGS[level]}
      </p>
      <p className="mt-4 border-l-2 border-line-strong pl-3.5 text-[0.95rem] italic leading-[1.55] text-text-muted">
        Down by the river, the lights began to sparkle.
      </p>
      <p className="mt-5 text-[0.88rem] font-semibold text-teal">
        {level === "simple" ? t.savedSimple : t.savedAdvanced}
      </p>
    </div>
  );
}
