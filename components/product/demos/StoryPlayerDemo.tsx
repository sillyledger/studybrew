"use client";

// Stories & Reads hero demo: a story player that looks like it works. Play
// moves the bar on a timer (no audio file), with -10 / +10 and a speed switch.

import { useEffect, useState } from "react";
import { fmt, getDict, type Locale } from "@/lib/i18n";
import { showsXiaoyuzhou } from "@/lib/shows";

const LENGTH = 372; // 6:12
const SPEEDS = [0.75, 1, 1.25];
const KEY_WORDS = [
  { word: "hawker centre", def: "a place with many small food stalls" },
  { word: "sparkle", def: "to shine with small flashes of light" },
  { word: "spicy", def: "with a hot taste" },
];

const time = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export default function StoryPlayerDemo({ locale = "en" }: { locale?: Locale }) {
  const t = getDict(locale).product.demo.player;
  const [playing, setPlaying] = useState(false);
  const [pos, setPos] = useState(48);
  const [speed, setSpeed] = useState(1);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setPos((p) => {
        const next = p + 0.25 * speed;
        if (next >= LENGTH) {
          setPlaying(false);
          return LENGTH;
        }
        return next;
      });
    }, 250);
    return () => clearInterval(t);
  }, [playing, speed]);

  const skip = (d: number) => setPos((p) => Math.min(LENGTH, Math.max(0, p + d)));

  return (
    <div className="grid gap-6 p-5 sm:p-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:gap-8">
      <div className="min-w-0">
        <div className="flex items-center gap-3.5">
          <img src="/characters/luna.svg" alt="" width={56} height={56} className="h-14 w-14 shrink-0 rounded-full" />
          <div className="min-w-0">
            <div className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-text-muted-2">Story Brew · B1–B2</div>
            <h3 className="mt-0.5 truncate text-[1.5rem] leading-tight">Luna in Singapore</h3>
          </div>
        </div>

        <div className="mt-6 rounded-[16px] border border-line bg-panel p-4 sm:p-5">
          <div
            className="h-1.5 cursor-pointer overflow-hidden rounded-full bg-line"
            role="slider"
            aria-label={t.ariaPosition}
            aria-valuemin={0}
            aria-valuemax={LENGTH}
            aria-valuenow={Math.round(pos)}
            aria-valuetext={`${time(pos)} of ${time(LENGTH)}`}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") skip(10);
              if (e.key === "ArrowLeft") skip(-10);
            }}
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              setPos(((e.clientX - r.left) / r.width) * LENGTH);
            }}
          >
            <div className="h-full rounded-full bg-teal" style={{ width: `${(pos / LENGTH) * 100}%` }} />
          </div>
          <div className="mt-1.5 flex justify-between text-[0.7rem] tabular-nums text-text-muted-2">
            <span>{time(pos)}</span>
            <span>{time(LENGTH)}</span>
          </div>

          <div className="mt-3 flex items-center justify-center gap-4">
            <button type="button" onClick={() => skip(-10)} aria-label={t.ariaBack} className="rounded-full px-2.5 py-1.5 text-[0.82rem] font-semibold text-text-muted hover:text-text-primary">
              −10
            </button>
            <button
              type="button"
              onClick={() => {
                if (pos >= LENGTH) setPos(0);
                setPlaying(!playing);
              }}
              aria-label={playing ? t.ariaPause : t.ariaPlay}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-teal text-teal-ink transition-opacity hover:opacity-90"
            >
              {playing ? (
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <rect x="6" y="5" width="4" height="14" rx="1" />
                  <rect x="14" y="5" width="4" height="14" rx="1" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M7 4.5v15l12-7.5z" />
                </svg>
              )}
            </button>
            <button type="button" onClick={() => skip(10)} aria-label={t.ariaForward} className="rounded-full px-2.5 py-1.5 text-[0.82rem] font-semibold text-text-muted hover:text-text-primary">
              +10
            </button>
          </div>

          <div role="radiogroup" aria-label={t.ariaSpeed} className="mx-auto mt-3 flex w-fit rounded-[9px] border border-line bg-background p-1">
            {SPEEDS.map((s) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={speed === s}
                onClick={() => setSpeed(s)}
                className={`rounded-[6px] px-2.5 py-0.5 text-[0.74rem] font-semibold tabular-nums transition-colors ${
                  speed === s ? "bg-teal/15 text-teal" : "text-text-muted hover:text-text-primary"
                }`}
              >
                {s}×
              </button>
            ))}
          </div>
        </div>

        <p className="mt-4 text-[0.8rem] text-text-muted">{t.download}</p>
        <ul className="mt-2.5 flex flex-wrap gap-2" aria-label={t.ariaAlsoOn}>
          {["Spotify", "Apple", ...(showsXiaoyuzhou(locale) ? ["小宇宙"] : [])].map((c) => (
            <li key={c} className="rounded-full border border-line-strong px-3 py-1 text-[0.74rem] font-medium">
              {c}
            </li>
          ))}
        </ul>
      </div>

      <section aria-label={t.ariaBefore} className="self-start rounded-[20px] bg-cream p-5 text-cream-ink sm:p-6">
        <h4 className="text-[1rem] font-bold tracking-[-0.02em]">{fmt(t.wordsHeading, { n: KEY_WORDS.length })}</h4>
        <dl className="mt-3.5 flex flex-col gap-2.5">
          {KEY_WORDS.map((k) => (
            <div key={k.word} className="text-[0.93rem] leading-[1.5]">
              <dt className="inline font-bold">{k.word}</dt>
              <dd className="inline text-cream-muted"> · {k.def}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
