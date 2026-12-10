"use client";

// A read card with an A / B level switch and Mark as read.

import { useState } from "react";
import { getDict, type Locale } from "@/lib/i18n";

const READS = {
  a: {
    level: "A1–A2",
    title: "My morning coffee",
    text: "Every morning I make a cup of coffee. I drink it by the window. The street is quiet. Then I am ready for the day.",
  },
  b: {
    level: "B1–B2",
    title: "The first coffee of the day",
    text: "My day doesn't really start until I've made my first coffee. I take it to the window and watch the street slowly wake up, before the emails and the noise begin.",
  },
};

export default function ReadSwitch({ locale = "en" }: { locale?: Locale }) {
  const t = getDict(locale).product.demo.readSwitch;
  const [level, setLevel] = useState<"a" | "b">("a");
  const [read, setRead] = useState(false);
  const r = READS[level];
  return (
    <div className="rounded-[18px] border border-line bg-panel-2 p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="rounded-full border border-teal/30 bg-teal/10 px-2.5 py-0.5 text-[0.72rem] font-semibold text-teal">{t.category}</span>
        <div role="radiogroup" aria-label={t.aria} className="inline-flex rounded-[10px] border border-line bg-background p-1">
          {(["a", "b"] as const).map((l) => (
            <button
              key={l}
              type="button"
              role="radio"
              aria-checked={level === l}
              onClick={() => setLevel(l)}
              className={`rounded-[7px] px-3.5 py-1 text-[0.8rem] font-semibold uppercase transition-colors ${
                level === l ? "bg-teal text-teal-ink" : "text-text-muted hover:text-text-primary"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>
      <div key={level} className="home-pop">
        <div className="mt-5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-text-muted-2">{r.level}</div>
        <h3 className="mt-1 text-[1.3rem] leading-tight">{r.title}</h3>
        <p className="mt-3 min-h-[6.4em] text-[1rem] leading-[1.65]">{r.text}</p>
      </div>
      <button
        type="button"
        aria-pressed={read}
        onClick={() => setRead(!read)}
        className={`mt-4 rounded-[10px] border px-4 py-2 text-[0.84rem] font-semibold transition-colors ${
          read ? "border-teal/40 bg-teal/10 text-teal" : "border-line-strong hover:bg-panel-hover"
        }`}
      >
        {read ? t.read : t.markRead}
      </button>
    </div>
  );
}
