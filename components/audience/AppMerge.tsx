"use client";

// Four separate apps on the left, one Study Brew window on the right, with a
// "Four apps" / "One notebook" toggle that lights up one side.

import { useState } from "react";
import { ACCENT, type Accent } from "@/components/product/accent";

export type MergeApp = {
  /** A rendered icon, e.g. <BookIcon className="h-[18px] w-[18px]" />. */
  icon: React.ReactNode;
  name: string;
  line: string;
};

export type MergeRow = { dot: Accent; text: string; tag: string };

export type AppMergeProps = {
  apps: MergeApp[];
  rows: MergeRow[];
  /** Name in the window's top bar. */
  windowTitle?: string;
  labels?: { apps: string; merged: string };
};

export default function AppMerge({
  apps,
  rows,
  windowTitle = "Study Brew",
  labels = { apps: "Four apps", merged: "One notebook" },
}: AppMergeProps) {
  const [merged, setMerged] = useState(true);
  return (
    <div>
      <div className="grid items-center gap-5 lg:grid-cols-[minmax(0,1fr)_56px_minmax(0,1fr)]">
        <ul className="grid gap-3 sm:grid-cols-2">
          {apps.map(({ icon, name, line }) => (
            <li
              key={name}
              className={`flex items-start gap-3 rounded-[14px] border border-line bg-panel-2 p-4 transition-[opacity,transform] duration-500 ease-out ${
                merged ? "scale-[0.96] opacity-40" : "scale-100 opacity-100"
              }`}
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-panel-hover text-text-muted">
                {icon}
              </span>
              <span className="min-w-0 hyphens-auto break-words [hyphenate-limit-chars:14_5_5]">
                <span className="block text-[0.92rem] font-bold">{name}</span>
                <span className="mt-0.5 block text-[0.8rem] leading-[1.45] text-text-muted">{line}</span>
              </span>
            </li>
          ))}
        </ul>

        <div className="flex justify-center text-teal" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-8 w-8 rotate-90 lg:rotate-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 12h16M14 6l6 6-6 6" />
          </svg>
        </div>

        <div
          className={`overflow-hidden rounded-[16px] border bg-panel-2 transition-[opacity,border-color,box-shadow] duration-500 ease-out ${
            merged ? "border-teal opacity-100 shadow-[0_24px_60px_-28px_rgba(93,202,165,0.45)]" : "border-line opacity-40"
          }`}
        >
          <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
            <span className="flex gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
              <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
              <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
            </span>
            <span className="text-[0.78rem] font-semibold">{windowTitle}</span>
          </div>
          <ul>
            {rows.map((r) => (
              <li key={r.text} className="flex items-center gap-3 border-t border-line px-4 py-3.5 first:border-t-0">
                <span className={`h-2 w-2 shrink-0 rounded-full ${ACCENT[r.dot].bg}`} aria-hidden="true" />
                <span className="min-w-0 flex-1 text-[0.88rem] leading-[1.4]">{r.text}</span>
                <span className="shrink-0 text-[0.72rem] text-text-muted-2">{r.tag}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div role="radiogroup" aria-label={`${labels.apps} / ${labels.merged}`} className="mx-auto mt-8 flex w-fit rounded-[12px] border border-line bg-panel-2 p-1">
        {[
          { on: false, label: labels.apps },
          { on: true, label: labels.merged },
        ].map((o) => (
          <button
            key={o.label}
            type="button"
            role="radio"
            aria-checked={merged === o.on}
            onClick={() => setMerged(o.on)}
            className={`rounded-[9px] px-4 py-2 text-[0.86rem] font-semibold transition-colors duration-300 ${
              merged === o.on ? "bg-teal text-teal-ink" : "text-text-muted hover:text-text-primary"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
