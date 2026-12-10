"use client";

// Three checked words go into a deck: its count goes from 22 to 25.

import { useState } from "react";
import { CheckIcon } from "@/components/Icons";
import { getDict, type Locale } from "@/lib/i18n";

const PICKED = ["significant", "evidence", "approach"];

export default function DeckMovePanel({ locale = "en" }: { locale?: Locale }) {
  const t = getDict(locale).product.demo;
  const [moved, setMoved] = useState(false);
  return (
    <div className="rounded-[18px] border border-line bg-panel-2 p-5 sm:p-7">
      <div className="grid items-center gap-4 sm:grid-cols-[minmax(0,1fr)_32px_minmax(0,1fr)]">
        <ul className="rounded-[12px] border border-line bg-background">
          {PICKED.map((w) => (
            <li key={w} className="flex items-center gap-2.5 border-t border-line px-3.5 py-2.5 text-[0.86rem] first:border-t-0">
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] bg-yellow text-ink">
                <CheckIcon className="h-3 w-3" />
              </span>
              {w}
            </li>
          ))}
        </ul>
        <div className="flex justify-center text-yellow" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-6 w-6 rotate-90 sm:rotate-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 12h16M14 6l6 6-6 6" />
          </svg>
        </div>
        <div className="rounded-[14px] border border-yellow/40 bg-panel p-4">
          <div className="text-[0.98rem] font-bold">{t.deckMove.deck}</div>
          <div aria-live="polite" className="mt-1 text-[0.84rem] text-text-muted">
            <span key={String(moved)} className={moved ? "home-pop inline-block font-semibold text-yellow" : ""}>
              {moved ? 25 : 22}
            </span>{" "}
            {t.cardsWord}
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setMoved(!moved)}
        className="mt-5 w-full rounded-[10px] border border-teal bg-teal py-2.5 text-[0.86rem] font-semibold text-teal-ink transition-opacity hover:opacity-90"
      >
        {moved ? t.deckMove.moved : t.deckMove.move}
      </button>
    </div>
  );
}
