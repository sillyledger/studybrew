"use client";

// Help hub search: searches every live help article as you type (title,
// description, topic name and keywords from lib/help.ts). Client-side only.
// Combobox pattern: the input owns a listbox of results.

import { useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HELP_TOPICS, helpArticleHref } from "@/lib/help";

const MAX_RESULTS = 6;

type Entry = {
  key: string;
  title: string;
  topic: string;
  href: string;
  /** Lowercased fields to match against. */
  t: string;
  d: string;
  tp: string;
  kw: string[];
};

const ENTRIES: Entry[] = HELP_TOPICS.flatMap((topic) =>
  topic.articles
    .filter((a) => a.live)
    .map((a) => ({
      key: `${topic.slug}/${a.slug}`,
      title: a.title,
      topic: topic.title,
      href: helpArticleHref(a),
      t: a.title.toLowerCase(),
      d: a.description.toLowerCase(),
      tp: topic.title.toLowerCase(),
      kw: (a.keywords ?? []).map((k) => k.toLowerCase()),
    })),
);

/** True when some word in `text` starts with `term`. */
const wordStart = (text: string, term: string) =>
  text.startsWith(term) || text.includes(` ${term}`);

/** Every term must match somewhere; title matches score highest. */
function search(query: string): Entry[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/);
  const scored: { e: Entry; score: number; i: number }[] = [];
  ENTRIES.forEach((e, i) => {
    let score = 0;
    for (const term of terms) {
      let s = 0;
      if (wordStart(e.t, term)) s = 100;
      else if (e.t.includes(term)) s = 70;
      else if (e.kw.some((k) => wordStart(k, term))) s = 40;
      else if (e.kw.some((k) => k.includes(term))) s = 30;
      else if (wordStart(e.tp, term) || wordStart(e.d, term)) s = 20;
      else if (e.tp.includes(term) || e.d.includes(term)) s = 10;
      if (!s) return;
      score += s;
    }
    if (e.t.includes(q)) score += 50; // whole query in the title
    scored.push({ e, score, i });
  });
  return scored
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .slice(0, MAX_RESULTS)
    .map((x) => x.e);
}

export default function HelpSearch() {
  const router = useRouter();
  const id = useId();
  const listId = `${id}-list`;
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const boxRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => search(query), [query]);
  const hasQuery = query.trim().length > 0;
  const showList = open && hasQuery;
  const expanded = showList && results.length > 0;

  // Close when clicking or tapping outside.
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (!boxRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);

  // ⌘K / Ctrl+K focuses the box (the hint is shown in it).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (entry: Entry | undefined) => {
    if (!entry) return;
    setOpen(false);
    router.push(entry.href);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      if (!results.length) return;
      e.preventDefault();
      setOpen(true);
      const last = results.length - 1;
      setActive((i) =>
        e.key === "ArrowDown" ? (i >= last ? 0 : i + 1) : i <= 0 ? last : i - 1,
      );
    } else if (e.key === "Enter") {
      if (!hasQuery) return;
      e.preventDefault();
      go(results[active >= 0 ? active : 0]);
    } else if (e.key === "Escape") {
      if (showList) e.preventDefault();
      setOpen(false);
      setActive(-1);
    }
  };

  return (
    <div ref={boxRef} className="relative mt-6 max-w-[540px]">
      <div className="flex items-center gap-3 rounded-[13px] border border-line-strong bg-panel-2 px-4 py-3.5 text-left text-[0.9rem] text-text-muted-2 focus-within:border-text-muted-2">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="h-[18px] w-[18px] shrink-0"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>
        <input
          ref={inputRef}
          type="search"
          role="combobox"
          aria-label="Search help articles"
          aria-expanded={expanded}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={expanded && active >= 0 ? `${id}-opt-${active}` : undefined}
          autoComplete="off"
          spellCheck={false}
          placeholder="Search for an answer…"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(-1);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          className="min-w-0 flex-1 bg-transparent text-text-primary outline-none placeholder:text-text-muted-2 [&::-webkit-search-cancel-button]:hidden"
        />
        <kbd className="ml-auto shrink-0 rounded border border-line-strong px-1.5 py-0.5 font-sans text-[0.72rem]">
          ⌘ K
        </kbd>
      </div>

      <ul
        id={listId}
        role="listbox"
        aria-label="Help articles"
        hidden={!expanded}
        className="absolute inset-x-0 top-[calc(100%+6px)] z-30 overflow-hidden rounded-[13px] border border-line-strong bg-panel py-1.5 text-left shadow-[0_18px_40px_-12px_rgba(0,0,0,0.6)]"
      >
        {results.map((r, i) => (
          <li
            key={r.key}
            id={`${id}-opt-${i}`}
            role="option"
            aria-selected={i === active}
            onPointerDown={(e) => e.preventDefault()}
            onClick={() => go(r)}
            onMouseMove={() => setActive(i)}
            className={`flex cursor-pointer items-baseline gap-3 px-4 py-2.5 ${
              i === active ? "bg-panel-hover" : ""
            }`}
          >
            <span className="min-w-0 flex-1 truncate text-[0.9rem] font-semibold text-text-primary">
              {r.title}
            </span>
            <span className="shrink-0 text-[0.76rem] text-text-muted-2">{r.topic}</span>
          </li>
        ))}
      </ul>

      {showList && results.length === 0 && (
        <div
          role="status"
          className="absolute inset-x-0 top-[calc(100%+6px)] z-30 rounded-[13px] border border-line-strong bg-panel px-4 py-3.5 text-left text-[0.86rem] text-text-muted shadow-[0_18px_40px_-12px_rgba(0,0,0,0.6)]"
        >
          No articles found. Try another word, or{" "}
          <Link href="/contact" className="text-teal underline decoration-teal-dim underline-offset-2 hover:text-text-primary">
            contact us
          </Link>
          .
        </div>
      )}
    </div>
  );
}
