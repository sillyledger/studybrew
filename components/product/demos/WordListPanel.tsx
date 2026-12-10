"use client";

// Word list preview: filter chips, a search box, an Export button and 5 words.

import { useState } from "react";
import { SearchIcon } from "@/components/Icons";
import { getDict, type Locale } from "@/lib/i18n";

type Status = "New" | "Learning" | "Known";
const WORDS: { word: string; def: string; status: Status }[] = [
  { word: "hawker centre", def: "a place with many small food stalls", status: "Learning" },
  { word: "sparkle", def: "to shine with small flashes of light", status: "New" },
  { word: "spicy", def: "with a hot taste", status: "Known" },
  { word: "landed", def: "came down to the ground after flying", status: "Learning" },
  { word: "stalls", def: "small tables or shops that sell things", status: "New" },
];
const FILTERS = ["All", "New", "Learning", "Known"] as const;
const STATUS_CLASS: Record<Status, string> = {
  New: "border-coral/30 bg-coral/10 text-coral",
  Learning: "border-line-strong text-text-primary",
  Known: "border-line text-text-muted",
};

export default function WordListPanel({ locale = "en" }: { locale?: Locale }) {
  const t = getDict(locale).product.demo.wordList;
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const filterLabel = (f: (typeof FILTERS)[number]) => t.filters[FILTERS.indexOf(f)];
  const statusLabel = (s: Status) => t.filters[FILTERS.indexOf(s)];
  const rows = WORDS.filter((w) => filter === "All" || w.status === filter);
  return (
    <div className="rounded-[18px] border border-line bg-panel-2 p-4 sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-[9px] border border-line-strong bg-background px-3 py-2 text-[0.8rem] text-text-muted-2">
          <SearchIcon className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{t.search}</span>
        </div>
        <span className="rounded-[9px] border border-line-strong px-3 py-2 text-[0.8rem] font-semibold">{t.export}</span>
      </div>
      <div role="group" aria-label={t.ariaFilter} className="mt-3 flex flex-wrap gap-1.5">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-full border px-3 py-1 text-[0.76rem] font-semibold transition-colors ${
              filter === f ? "border-coral bg-coral/15 text-coral" : "border-line text-text-muted hover:text-text-primary"
            }`}
          >
            {filterLabel(f)}
          </button>
        ))}
      </div>
      <table className="mt-4 w-full table-fixed border-collapse text-left text-[0.8rem]">
        <thead>
          <tr className="text-[0.64rem] font-semibold uppercase tracking-[0.12em] text-text-muted-2">
            <th className="w-[30%] pb-2 font-semibold">{t.word}</th>
            <th className="pb-2 font-semibold">{t.meaning}</th>
            <th className="w-[82px] pb-2 text-right font-semibold">{t.status}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((w) => (
            <tr key={w.word} className="border-t border-line align-top">
              <td className="py-2.5 pr-2 font-semibold">{w.word}</td>
              <td className="py-2.5 pr-2 leading-[1.45] text-text-muted">{w.def}</td>
              <td className="py-2.5 text-right">
                <span className={`inline-block rounded-full border px-2 py-0.5 text-[0.66rem] font-semibold ${STATUS_CLASS[w.status]}`}>
                  {statusLabel(w.status)}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
