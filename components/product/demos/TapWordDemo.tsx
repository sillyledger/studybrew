"use client";

// Tap a word demo: tap a dotted word to see its meaning in a small card under
// it, then save it to the cup. Static data, nothing loaded from outside.

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Cup from "@/components/Cup";
import { BookIcon, BookmarkIcon, CupIcon, FolderIcon, HeadphonesIcon, HomeIcon } from "@/components/Icons";

type Entry = { word: string; pos: string; def: string };

const WORDS: Record<string, Entry> = {
  landed: { word: "landed", pos: "verb", def: "came down to the ground after flying" },
  hawker: { word: "hawker centre", pos: "noun", def: "a place with many small food stalls" },
  stalls: { word: "stalls", pos: "noun", def: "small tables or shops that sell things" },
  spicy: { word: "spicy", pos: "adjective", def: "with a hot taste" },
  sparkle: { word: "sparkle", pos: "verb", def: "to shine with small flashes of light" },
};

// The story text: plain strings and tappable word keys.
const TEXT: (string | { key: keyof typeof WORDS })[] = [
  "The plane ",
  { key: "landed" },
  " softly. Luna looked out at the busy ",
  { key: "hawker" },
  ", full of small food ",
  { key: "stalls" },
  ". The air was warm, and everything smelled ",
  { key: "spicy" },
  ". Down by the river, the lights began to ",
  { key: "sparkle" },
  ".",
];

const START_COUNT = 3;
const CUP_FULL_AT = 12;

const NAV = [
  { icon: HomeIcon, label: "Today" },
  { icon: HeadphonesIcon, label: "Stories", on: true },
  { icon: BookIcon, label: "Reads" },
  { icon: CupIcon, label: "Review", count: true },
  { icon: BookmarkIcon, label: "Words" },
  { icon: FolderIcon, label: "Notebooks" },
];

export default function TapWordDemo() {
  const [open, setOpen] = useState<string | null>(null);
  const [saved, setSaved] = useState<string[]>([]); // newest first
  const [pos, setPos] = useState({ left: 0, top: 0 });
  const textRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const count = START_COUNT + saved.length;

  // Put the card right under the open word, kept inside the text column.
  const place = useCallback(() => {
    const box = textRef.current;
    const word = open ? wordRefs.current[open] : null;
    const card = cardRef.current;
    if (!box || !word || !card) return;
    const b = box.getBoundingClientRect();
    const w = word.getBoundingClientRect();
    const maxLeft = Math.max(0, b.width - card.offsetWidth);
    setPos({
      left: Math.min(Math.max(0, w.left - b.left), maxLeft),
      top: w.bottom - b.top + 6,
    });
  }, [open]);

  useLayoutEffect(place, [place]);
  useEffect(() => {
    if (!open) return;
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [open, place]);

  // Tapping anywhere outside the card and the words closes the card.
  useEffect(() => {
    if (!open) return;
    function onDown(e: PointerEvent) {
      const t = e.target as Node;
      if (cardRef.current?.contains(t)) return;
      if (Object.values(wordRefs.current).some((el) => el?.contains(t))) return;
      setOpen(null);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(null);
    }
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const save = (key: string) => {
    if (!saved.includes(key)) setSaved([key, ...saved]);
  };

  const entry = open ? WORDS[open] : null;
  const isSaved = open ? saved.includes(open) : false;

  return (
    <div className="grid md:grid-cols-[minmax(0,1fr)_260px] lg:grid-cols-[200px_minmax(0,1fr)_280px] lg:min-h-[560px]">
      {/* Sidebar (wide screens only) */}
      <aside aria-hidden="true" className="hidden border-r border-line px-3.5 py-5 lg:block">
        <div className="mx-1.5 mb-5 flex items-center gap-2.5 text-[0.84rem] font-semibold">
          <span className="grid h-6 w-6 place-items-center rounded-[7px] bg-teal text-[11px] text-teal-ink">L</span>
          Luna&apos;s notes
        </div>
        {NAV.map(({ icon: Icon, label, on, count: c }) => (
          <div
            key={label}
            className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[0.8rem] ${
              on ? "bg-panel text-text-primary" : "text-text-muted"
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            {label}
            {c && <span className="ml-auto text-[0.68rem] text-text-muted-2">{count}</span>}
          </div>
        ))}
      </aside>

      {/* The story */}
      <div className="min-w-0 px-6 pb-10 pt-8 md:px-10 md:pt-10 lg:px-14">
        <div className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-text-muted-2">
          Story Brew · B1–B2
        </div>
        <h3 className="mt-2 text-[1.9rem] leading-tight">Luna in Singapore</h3>
        <div
          ref={textRef}
          className="relative mt-6 max-w-[620px] text-[1.2rem] leading-[2.2] text-[color-mix(in_srgb,var(--color-text-primary)_90%,transparent)] md:text-[1.3rem]"
        >
          <p>
            {TEXT.map((part, i) => {
              if (typeof part === "string") return part;
              const key = part.key;
              const on = open === key;
              const done = saved.includes(key);
              return (
                <button
                  key={i}
                  ref={(el) => {
                    wordRefs.current[key] = el;
                  }}
                  type="button"
                  aria-expanded={on}
                  aria-label={`${WORDS[key].word}: show meaning`}
                  onClick={() => setOpen(on ? null : key)}
                  className={`rounded px-0.5 leading-[1.3] transition-colors ${
                    on ? "bg-teal/20 text-teal" : "hover:bg-teal-tint"
                  } ${done ? "border-b-2 border-solid border-teal" : "border-b-2 border-dotted border-text-muted"}`}
                >
                  {WORDS[key].word}
                </button>
              );
            })}
          </p>

          {entry && (
            <div
              ref={cardRef}
              role="dialog"
              aria-label={`Meaning of ${entry.word}`}
              className="home-pop absolute z-10 w-[min(280px,100%)] rounded-[12px] border border-line-strong bg-panel p-3.5 text-left leading-normal shadow-[0_18px_40px_-16px_rgba(0,0,0,0.7)]"
              style={{ left: pos.left, top: pos.top }}
            >
              <div className="flex items-baseline gap-2">
                <span className="text-[1rem] font-bold text-text-primary">{entry.word}</span>
                <span className="text-[0.74rem] text-text-muted">{entry.pos}</span>
              </div>
              <p className="mt-1 text-[0.86rem] leading-[1.45] text-text-primary">{entry.def}</p>
              <button
                type="button"
                onClick={() => save(open!)}
                disabled={isSaved}
                className={`mt-3 rounded-[8px] px-3 py-1.5 text-[0.78rem] font-semibold transition-opacity ${
                  isSaved ? "bg-teal-tint text-teal" : "bg-teal text-teal-ink hover:opacity-90"
                }`}
              >
                {isSaved ? "✓ Saved" : "Save word"}
              </button>
            </div>
          )}
        </div>
        <p className="mt-8 text-[0.84rem] text-text-muted">Tap a dotted word. In the app, every word works.</p>
      </div>

      {/* Cup and saved words */}
      <aside className="flex flex-col gap-4 border-t border-line px-5 py-6 md:border-l md:border-t-0">
        <div className="flex items-center gap-3.5 rounded-[14px] border border-line bg-panel p-4">
          <Cup
            id="tap-demo-cup"
            fraction={Math.min(count, CUP_FULL_AT) / CUP_FULL_AT}
            ariaLabel={`A cup with ${count} saved words`}
            className="home-demo-cup w-[56px] shrink-0"
          />
          <div aria-live="polite">
            <div className="text-[1.5rem] font-bold leading-tight tracking-[-0.03em]">{count}</div>
            <div className="text-[0.72rem] text-text-muted">words in your cup</div>
          </div>
        </div>
        <div className="text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-text-muted-2">
          Your words from this story
        </div>
        {saved.length === 0 ? (
          <p className="rounded-[12px] border border-dashed border-line-strong p-4 text-[0.8rem] leading-[1.5] text-text-muted">
            Tap a word, then save it. It shows up here and in your next review.
          </p>
        ) : (
          <ul className="-mt-1">
            {saved.map((k) => (
              <li key={k} className="home-pop border-t border-line py-2.5 text-[0.8rem] first:border-t-0">
                <b className="block font-semibold">{WORDS[k].word}</b>
                <span className="text-[0.74rem] text-text-muted">
                  {WORDS[k].pos} · {WORDS[k].def}
                </span>
              </li>
            ))}
          </ul>
        )}
      </aside>
    </div>
  );
}
