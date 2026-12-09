"use client";

// "Tested from mainland China": a status card whose ticks turn from grey to
// coral one after another when it scrolls into view.

import { useEffect, useState } from "react";
import { CheckIcon } from "@/components/Icons";
import { useInView } from "./useInView";

export type ChinaCheckProps = {
  title: string;
  rows: string[];
  footnote?: string;
  /** The status words, in the page's language. */
  labels?: { passed: string; checking: string };
};

export default function ChinaCheck({
  title,
  rows,
  footnote,
  labels = { passed: "All passed", checking: "Checking" },
}: ChinaCheckProps) {
  const [ref, inView] = useInView<HTMLDivElement>();
  const [done, setDone] = useState(0);

  useEffect(() => {
    if (!inView || done >= rows.length) return;
    const t = setTimeout(() => setDone((n) => n + 1), done === 0 ? 250 : 380);
    return () => clearTimeout(t);
  }, [inView, done, rows.length]);

  return (
    <div ref={ref} className="mx-auto max-w-[560px] overflow-hidden rounded-[18px] border border-line-strong bg-panel-2">
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3.5">
        <span className="text-[0.92rem] font-semibold">{title}</span>
        <span className="flex items-center gap-1.5 text-[0.74rem] text-text-muted">
          <span className={`h-2 w-2 rounded-full transition-colors duration-500 ${done >= rows.length ? "bg-coral" : "bg-line-strong"}`} />
          {done >= rows.length ? labels.passed : labels.checking}
        </span>
      </div>
      <ul>
        {rows.map((r, i) => {
          const ok = i < done;
          return (
            <li key={r} className="flex items-center gap-3.5 border-t border-line px-5 py-3.5 text-[0.92rem] first:border-t-0">
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-[background-color,color,transform] duration-500 ${
                  ok ? "scale-100 bg-coral/15 text-coral" : "scale-90 bg-panel-hover text-text-muted-2"
                }`}
              >
                <CheckIcon className="h-3.5 w-3.5" />
              </span>
              <span className={`transition-colors duration-500 ${ok ? "text-text-primary" : "text-text-muted"}`}>{r}</span>
            </li>
          );
        })}
      </ul>
      {footnote && <p className="border-t border-line px-5 py-3 text-[0.8rem] text-text-muted">{footnote}</p>}
    </div>
  );
}
