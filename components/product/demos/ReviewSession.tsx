"use client";

// Words & review hero demo: 4 cards. Click or Space flips, then Again / Good /
// Easy (or 1 / 2 / 3) moves on. Keys work while the demo is on screen.

import { useCallback, useEffect, useRef, useState } from "react";
import Cup from "@/components/Cup";
import { fmt, getDict, type Locale } from "@/lib/i18n";

const CARDS = [
  { word: "hawker centre", pos: "noun", def: "a place with many small food stalls", example: "Luna looked out at the busy hawker centre." },
  { word: "sparkle", pos: "verb", def: "to shine with small flashes of light", example: "Down by the river, the lights began to sparkle." },
  { word: "spicy", pos: "adjective", def: "with a hot taste", example: "The air was warm, and everything smelled spicy." },
  { word: "landed", pos: "verb", def: "came down to the ground after flying", example: "The plane landed softly." },
];

const RATING_KEYS = [
  { key: "1", className: "border-coral/40 text-coral hover:bg-coral/10" },
  { key: "2", className: "border-line-strong text-text-primary hover:bg-panel-hover" },
  { key: "3", className: "border-line-strong text-text-primary hover:bg-panel-hover" },
];

export default function ReviewSession({ locale = "en" }: { locale?: Locale }) {
  const t = getDict(locale).product.demo.review;
  const RATINGS = RATING_KEYS.map((r, i) => ({ ...r, label: [t.again, t.good, t.easy][i] }));
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const visible = useRef(false);
  const done = i >= CARDS.length;

  const rate = useCallback(() => {
    setFlipped(false);
    setI((n) => n + 1);
  }, []);

  const restart = () => {
    setI(0);
    setFlipped(false);
  };

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => (visible.current = e.intersectionRatio >= 0.5), { threshold: [0, 0.5, 1] });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!visible.current || done || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement;
      if (t.closest("input, textarea, select, [contenteditable]")) return;
      // A focused button or link outside the demo keeps its own Space.
      if (t.closest("a, button") && !rootRef.current?.contains(t)) return;
      if (e.key === " ") {
        e.preventDefault();
        if (!flipped) setFlipped(true);
      } else if (flipped && ["1", "2", "3"].includes(e.key)) {
        rate();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [done, flipped, rate]);

  const card = CARDS[Math.min(i, CARDS.length - 1)];
  const progress = Math.min(i + (done ? 0 : 1), CARDS.length);

  return (
    <div ref={rootRef} className="grid md:grid-cols-[minmax(0,1fr)_240px]">
      <div className="min-w-0 p-5 sm:p-8">
        <div className="flex items-center gap-3 text-[0.78rem] text-text-muted">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
            <div className="h-full rounded-full bg-coral transition-[width] duration-300" style={{ width: `${(i / CARDS.length) * 100}%` }} />
          </div>
          <span aria-live="polite" className="shrink-0 tabular-nums">
            {done
              ? fmt(t.ofTotal, { a: CARDS.length, b: CARDS.length })
              : fmt(t.ofTotal, { a: progress, b: CARDS.length })}
          </span>
        </div>

        {done ? (
          <div className="home-pop flex min-h-[300px] flex-col items-center justify-center text-center">
            <p className="text-[1.5rem] font-bold tracking-[-0.02em]">{t.cupFull}</p>
            <button type="button" onClick={restart} className="mt-3 text-[0.9rem] font-semibold text-teal underline-offset-4 hover:underline">
              {t.startAgain}
            </button>
          </div>
        ) : (
          <>
            <button
              key={`${i}-${flipped}`}
              type="button"
              onClick={() => setFlipped(true)}
              aria-label={flipped ? `${card.word}: ${card.def}` : fmt(t.showMeaningAria, { word: card.word })}
              className="home-pop mt-6 flex min-h-[230px] w-full flex-col items-center justify-center rounded-[18px] border border-line-strong bg-panel px-6 py-8 text-center"
            >
              <span className="text-[clamp(1.8rem,4vw,2.4rem)] font-bold tracking-[-0.03em]">{card.word}</span>
              {flipped ? (
                <>
                  <span className="mt-1 text-[0.8rem] text-text-muted">{card.pos}</span>
                  <span className="mt-4 max-w-[34ch] text-[1.05rem] leading-[1.5]">{card.def}</span>
                  <span className="mt-3 max-w-[40ch] text-[0.9rem] italic leading-[1.5] text-text-muted">{card.example}</span>
                </>
              ) : (
                <span className="mt-4 text-[0.8rem] text-text-muted-2">{t.tapSpace}</span>
              )}
            </button>

            <div className={`mt-4 grid grid-cols-3 gap-2.5 ${flipped ? "" : "invisible"}`}>
              {RATINGS.map((r) => (
                <button
                  key={r.label}
                  type="button"
                  onClick={rate}
                  tabIndex={flipped ? 0 : -1}
                  className={`flex items-center justify-center gap-2 rounded-[10px] border py-3 text-[0.88rem] font-semibold transition-colors ${r.className}`}
                >
                  {r.label}
                  <kbd className="rounded border border-line px-1.5 text-[0.66rem] font-medium text-text-muted-2">{r.key}</kbd>
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      <aside className="flex items-center gap-4 border-t border-line p-5 md:flex-col md:justify-center md:border-l md:border-t-0">
        <Cup
          id="review-demo-cup"
          fraction={i / CARDS.length}
          ariaLabel={`Cup ${Math.round((i / CARDS.length) * 100)}% full`}
          className="home-demo-cup w-[70px] shrink-0 md:w-[110px]"
        />
        <div className="md:text-center">
          <div className="text-[1.4rem] font-bold leading-tight">{i} / {CARDS.length}</div>
          <div className="text-[0.76rem] text-text-muted">{t.reviewedToday}</div>
        </div>
      </aside>
    </div>
  );
}
