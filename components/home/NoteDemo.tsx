"use client";

// Home hero demo: a pretend Study Brew window. Tap a word to save it (its
// meaning appears under it, it goes in the cup and the list), tap it again to
// unsave it. Plain client code, nothing loaded from outside.

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import Cup from "@/components/Cup";
import {
  BookIcon,
  BookmarkIcon,
  CupIcon,
  HeadphonesIcon,
  HomeIcon,
  ImportIcon,
  SearchIcon,
} from "@/components/Icons";
import { APP_LOGIN_URL, SIGNUPS_OPEN } from "@/lib/site";
import { fmt } from "@/lib/i18n/helpers";
import type { Dict } from "@/lib/i18n/en";

const DICT: Record<string, { pos: string; def: string; label?: string }> = {
  argue: { pos: "verb", def: "to disagree by talking" },
  theory: { pos: "noun", def: "an idea that explains" },
  tidy: { pos: "verb", def: "to make clean", label: "tidy up" },
  rest: { pos: "verb", def: "to relax or sleep" },
  clears: { pos: "verb", def: "removes" },
  waste: { pos: "noun", def: "what you don't need" },
  memories: { pos: "noun", def: "what you remember" },
  scientists: { pos: "noun", def: "people who study science" },
  brain: { pos: "noun", def: "the part that thinks" },
  ready: { pos: "adj", def: "prepared" },
  stores: { pos: "verb", def: "keeps for later" },
  learn: { pos: "verb", def: "to get new knowledge" },
};

const TEXT =
  "Scientists still argue about why we sleep. One theory says the brain uses the night to tidy up. While we rest, it clears away waste and stores new memories, so we wake up ready to learn.";

const TOKENS = TEXT.split(" ").map((tok) => {
  const punct = /[.,]$/.test(tok) ? tok.slice(-1) : "";
  const word = punct ? tok.slice(0, -1) : tok;
  const key = word.toLowerCase().replace(/[^a-z]/g, "");
  return { word, punct, key: DICT[key] ? key : null };
});

const START = ["argue", "theory", "tidy"];
const CUP_FULL_AT = 12;

function sidebarNav(t: Dict["home"]["noteDemo"]["nav"]) {
  return [
    { icon: HomeIcon, label: t.today },
    { icon: HeadphonesIcon, label: t.stories },
    { icon: BookIcon, label: t.reads },
    { icon: CupIcon, label: t.review, count: "due" as const },
    { icon: BookmarkIcon, label: t.words },
    { icon: SearchIcon, label: t.search, count: "⌘K" },
  ];
}

const NOTEBOOKS = [
  { label: "Science class", dot: "bg-blue", on: true },
  { label: "IELTS reading", dot: "bg-coral" },
  { label: "Work emails", dot: "bg-yellow" },
];

// The window's labels come from `text` (the page's language). The sample
// sentence, definitions, note and notebook names are English learning content
// and stay English on every page.
export default function NoteDemo({ text }: { text: Dict["home"]["noteDemo"] }) {
  const [saved, setSaved] = useState<string[]>(START);
  const [fresh, setFresh] = useState<string | null>(null);
  const [showMeanings, setShowMeanings] = useState(true);
  const textRef = useRef<HTMLDivElement>(null);

  const toggleWord = (key: string) => {
    if (saved.includes(key)) {
      setSaved(saved.filter((k) => k !== key));
      setFresh(null);
    } else {
      setSaved([...saved, key]);
      setFresh(key);
    }
  };

  // Meanings hang under their word and can't wrap. Nudge each one so it
  // stays inside the note and doesn't run into the one before it.
  const placeMeanings = useCallback(() => {
    const box = textRef.current;
    if (!box) return;
    const bounds = box.getBoundingClientRect();
    let lineTop: number | null = null;
    let lastRight = -Infinity;
    box.querySelectorAll<HTMLElement>("[data-meaning]").forEach((m) => {
      m.style.left = "0px";
      const word = m.parentElement!.getBoundingClientRect();
      const r = m.getBoundingClientRect();
      if (lineTop === null || Math.abs(word.top - lineTop) > 4) {
        lineTop = word.top;
        lastRight = -Infinity;
      }
      let dx = Math.max(0, lastRight + 8 - r.left);
      if (r.right + dx > bounds.right) dx = bounds.right - r.right;
      if (r.left + dx < bounds.left) dx = bounds.left - r.left;
      m.style.left = `${dx}px`;
      lastRight = r.right + dx;
    });
  }, []);

  useLayoutEffect(placeMeanings, [saved, placeMeanings]);
  useLayoutEffect(() => {
    const box = textRef.current;
    if (!box) return;
    const ro = new ResizeObserver(placeMeanings);
    ro.observe(box);
    document.fonts?.ready.then(placeMeanings);
    return () => ro.disconnect();
  }, [placeMeanings]);

  const count = saved.length;
  const recent = [...saved].reverse().slice(0, 5);
  const sipHref = SIGNUPS_OPEN ? APP_LOGIN_URL : "/roadmap";
  const plural = count === 1 ? "one" : "other";

  return (
    <div className="relative grid overflow-hidden rounded-[22px] border border-line-strong bg-panel-2 text-left min-[900px]:min-h-[640px] min-[900px]:grid-cols-[minmax(0,1fr)_270px] min-[1140px]:grid-cols-[220px_minmax(0,1fr)_290px]">
      {/* Sidebar (wide screens only) */}
      <aside
        aria-hidden="true"
        className="hidden border-r border-line bg-panel-2 px-3.5 py-5 min-[1140px]:block"
      >
        <div className="mx-1.5 mb-5 flex items-center gap-2.5 text-[0.84rem] font-semibold">
          <span className="grid h-6 w-6 place-items-center rounded-[7px] bg-teal text-[11px] text-teal-ink">
            A
          </span>
          {text.userNotes}
        </div>
        {sidebarNav(text.nav).map(({ icon: Icon, label, count: c }) => (
          <div
            key={label}
            className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[0.8rem] text-text-muted"
          >
            <Icon className="h-4 w-4 shrink-0" />
            {label}
            {c && (
              <span className="ml-auto text-[0.68rem] text-text-muted-2">
                {c === "due" ? count : c}
              </span>
            )}
          </div>
        ))}
        <div className="mx-2.5 mb-1.5 mt-[22px] text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-text-muted-2">
          {text.notebooks}
        </div>
        {NOTEBOOKS.map((n) => (
          <div
            key={n.label}
            className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[0.8rem] ${
              n.on ? "bg-panel text-text-primary" : "text-text-muted"
            }`}
          >
            <span className={`h-[7px] w-[7px] rounded-[2px] ${n.dot}`} />
            {n.label}
          </div>
        ))}
      </aside>

      {/* The note */}
      <div className="flex min-w-0 flex-col">
        <div className="flex h-[52px] items-center justify-between gap-4 border-b border-line px-5 text-[0.76rem] text-text-muted md:px-7">
          <span className="min-w-0 truncate">
            <span className="hidden sm:inline">Science class / </span>Why we sleep
          </span>
          <button
            type="button"
            role="switch"
            aria-label={text.definitionsAria}
            aria-checked={showMeanings}
            onClick={() => setShowMeanings(!showMeanings)}
            className="flex shrink-0 items-center gap-2 rounded-md text-text-muted hover:text-text-primary"
          >
            {text.definitions}<span className="hidden sm:inline">{text.underWords}</span>
            <span
              aria-hidden="true"
              className={`relative h-4 w-7 rounded-full transition-colors ${
                showMeanings ? "bg-teal" : "bg-panel-hover"
              }`}
            >
              <span
                className={`absolute top-0.5 h-3 w-3 rounded-full bg-white transition-[left] ${
                  showMeanings ? "left-[14px]" : "left-0.5"
                }`}
              />
            </span>
          </button>
        </div>
        <div className="max-w-[720px] px-6 pb-10 pt-8 md:px-[60px] md:pb-[50px] md:pt-11">
          <span className="mb-[18px] inline-flex max-w-full items-center gap-1.5 rounded-full border border-line px-2.5 py-[3px] text-[0.7rem] text-text-muted-2">
            <ImportIcon className="h-3 w-3 shrink-0" />
            <span className="truncate">{fmt(text.importedFrom, { source: "news-site.com/why-we-sleep" })}</span>
          </span>
          <h2 className="mb-5 text-[1.9rem] leading-tight">Why we sleep</h2>
          <div
            ref={textRef}
            className="relative text-[1.06rem] leading-[2.9] text-[color-mix(in_srgb,var(--color-text-primary)_90%,transparent)]"
          >
            {TOKENS.map(({ word, punct, key }, i) => {
              const space = i < TOKENS.length - 1 ? " " : "";
              if (!key) return word + punct + space;
              const isSaved = saved.includes(key);
              return (
                <span key={i}>
                  <button
                    type="button"
                    aria-pressed={isSaved}
                    onClick={() => toggleWord(key)}
                    className={`relative inline-block rounded leading-[1.3] transition-colors ${
                      isSaved
                        ? "text-text-primary"
                        : "hover:bg-teal-tint focus-visible:bg-teal-tint"
                    }`}
                  >
                    <span className={isSaved ? "border-b-2 border-teal" : ""}>{word}</span>
                    {isSaved && (
                      <span
                        data-meaning
                        className={`pointer-events-none absolute top-[calc(100%+3px)] whitespace-nowrap text-[0.62rem] leading-[1.1] text-teal transition-opacity duration-200 ${
                          showMeanings ? "opacity-90" : "opacity-0"
                        } ${fresh === key ? "home-pop" : ""}`}
                        style={{ left: 0 }}
                      >
                        {DICT[key].def}
                      </span>
                    )}
                  </button>
                  {punct}
                  {space}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {/* Cup, word list, review */}
      <aside className="grid gap-4 border-t border-line px-5 py-[22px] sm:grid-cols-2 min-[900px]:flex min-[900px]:flex-col min-[900px]:border-l min-[900px]:border-t-0">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3.5 rounded-[14px] border border-line bg-panel p-4">
            <Cup
              id="home-demo-cup"
              fraction={Math.min(count, CUP_FULL_AT) / CUP_FULL_AT}
              ariaLabel={fmt(text.cupAria[plural], { n: count })}
              className="home-demo-cup w-[62px] shrink-0"
            />
            <div aria-live="polite">
              <div className="text-[1.5rem] font-bold leading-tight tracking-[-0.03em]">
                {count}
              </div>
              <div className="text-[0.72rem] text-text-muted">
                {text.inCup[plural]}
              </div>
            </div>
          </div>
          <a
            href={sipHref}
            className="hidden rounded-[10px] bg-teal p-[11px] text-center text-[0.82rem] font-semibold text-teal-ink transition-opacity hover:opacity-90 sm:block min-[900px]:hidden"
          >
            {text.takeASip}
          </a>
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-text-muted-2">
            {text.wordsInNote}
          </div>
          <ul className="mt-1">
            {recent.map((k) => (
              <li
                key={k}
                className={`border-t border-line py-2.5 text-[0.8rem] first:border-t-0 ${
                  fresh === k ? "home-pop" : ""
                }`}
              >
                <b className="block font-semibold">{DICT[k].label ?? k}</b>
                <span className="text-[0.72rem] text-text-muted">
                  {DICT[k].pos} · {DICT[k].def}
                </span>
              </li>
            ))}
            {count === 0 && (
              <li className="py-2.5 text-[0.76rem] text-text-muted">
                {text.emptyHint}
              </li>
            )}
          </ul>
          <a
            href={sipHref}
            className="mt-4 block rounded-[10px] bg-teal p-[11px] text-center text-[0.82rem] font-semibold text-teal-ink transition-opacity hover:opacity-90 sm:hidden min-[900px]:mt-auto min-[900px]:block"
          >
            {text.takeASip}
          </a>
        </div>
      </aside>
    </div>
  );
}
