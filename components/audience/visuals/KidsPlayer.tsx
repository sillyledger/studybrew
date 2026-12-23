"use client";

// Night-style card for parents: Story Valley's cast, a player for one story
// (play/pause moves the bar on a timer, no audio file) and three chips.

import { useEffect, useState } from "react";

export type KidsPlayerProps = {
  title: string;
  /** Avatars under public/characters. */
  cast: { slug: string; name: string }[];
  meta: string;
  chips: string[];
  /** Names of the controls for screen readers. */
  labels: { play: string; pause: string; progress: string };
  /** Length in seconds for the pretend timer. */
  length?: number;
};

const STARS = [
  [8, 14, 2], [18, 40, 1.5], [27, 9, 1], [36, 28, 2], [48, 12, 1.5], [57, 34, 1], [66, 8, 2], [74, 24, 1],
  [83, 14, 1.5], [91, 38, 2], [12, 62, 1], [88, 66, 1.5], [62, 58, 1], [40, 70, 1.5],
];

const time = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export default function KidsPlayer({ title, cast, meta, chips, labels, length = 240 }: KidsPlayerProps) {
  const [playing, setPlaying] = useState(false);
  const [pos, setPos] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setPos((p) => {
        if (p + 0.25 >= length) {
          setPlaying(false);
          return length;
        }
        return p + 0.25;
      });
    }, 250);
    return () => clearInterval(t);
  }, [playing, length]);

  return (
    <div className="mx-auto max-w-[680px]">
      <div className="relative overflow-hidden rounded-[22px] border border-line-strong bg-[linear-gradient(180deg,#10141f,#1a2030)] p-6 sm:p-8">
        {STARS.map(([x, y, r], i) => (
          <span
            key={i}
            aria-hidden="true"
            className="absolute rounded-full bg-cream/60"
            style={{ left: `${x}%`, top: `${y}%`, width: r * 2, height: r * 2 }}
          />
        ))}
        <div className="relative flex justify-center gap-3 sm:gap-4">
          {cast.map((c) => (
            <img key={c.slug} src={`/characters/${c.slug}.svg`} alt={c.name} width={64} height={64} className="h-12 w-12 rounded-full sm:h-16 sm:w-16" />
          ))}
        </div>

        <div className="relative mt-7 rounded-[16px] border border-white/10 bg-black/25 p-4 sm:p-5">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => {
                if (pos >= length) setPos(0);
                setPlaying(!playing);
              }}
              aria-label={playing ? labels.pause : labels.play}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-teal text-teal-ink transition-opacity hover:opacity-90"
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
            <div className="min-w-0 flex-1">
              <div className="text-[1.05rem] font-bold leading-tight text-cream">{title}</div>
              <div className="mt-0.5 text-[0.78rem] text-yellow">{meta}</div>
            </div>
          </div>
          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-label={labels.progress} aria-valuemin={0} aria-valuemax={length} aria-valuenow={Math.round(pos)}>
            <div className="h-full rounded-full bg-yellow" style={{ width: `${(pos / length) * 100}%` }} />
          </div>
          <div className="mt-1.5 flex justify-between text-[0.7rem] tabular-nums text-cream/60">
            <span>{time(pos)}</span>
            <span>{time(length)}</span>
          </div>
        </div>
      </div>
      <ul className="mt-4 flex flex-wrap justify-center gap-2">
        {chips.map((c) => (
          <li key={c} className="rounded-full border border-yellow/35 bg-yellow/10 px-3 py-1 text-[0.78rem] font-medium text-yellow">
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
}
