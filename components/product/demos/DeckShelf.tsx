"use client";

// Flashcards hero demo: 5 decks as stacked cards. Picking one opens its first
// card below, with Show meaning.

import { useState } from "react";
import { getDict, type Locale } from "@/lib/i18n";

// The cards themselves stay English: they are the words you are learning.
const CARDS = [
  { word: "boarding pass", def: "a card that lets you get on a plane" },
  { word: "follow up", def: "to write again about something" },
  { word: "borrow", def: "to take something and give it back later" },
  { word: "photosynthesis", def: "how plants make food from light" },
  { word: "significant", def: "large or important" },
] as const;

export default function DeckShelf({ id, locale = "en" }: { id?: string; locale?: Locale }) {
  const t = getDict(locale).product.demo.deckShelf;
  const [open, setOpen] = useState(0);
  const [shown, setShown] = useState(false);
  const deck = t.decks[open];
  const card = CARDS[open];
  return (
    <section id={id} aria-label={t.aria} className="scroll-mt-24 pt-16 md:pt-20">
      <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
        {t.decks.map((d, i) => (
          <li key={d.name} className="relative pb-2 pr-2">
            <span aria-hidden="true" className="absolute inset-0 left-2 top-2 rounded-[16px] border border-line bg-panel" />
            <span aria-hidden="true" className="absolute inset-0 left-1 top-1 right-1 bottom-1 rounded-[16px] border border-line bg-panel-2" />
            <button
              type="button"
              aria-pressed={open === i}
              onClick={() => {
                setOpen(i);
                setShown(false);
              }}
              className={`relative flex h-[130px] w-full flex-col justify-between rounded-[16px] border bg-panel-2 p-4 text-left transition-colors ${
                open === i ? "border-yellow" : "border-line-strong hover:border-text-muted-2"
              }`}
            >
              <span className="self-start rounded-full border border-yellow/35 bg-yellow/10 px-2 py-0.5 text-[0.64rem] font-semibold text-yellow">
                {d.kind}
              </span>
              <span>
                <span className="block text-[0.98rem] font-bold leading-tight">{d.name}</span>
                <span className="mt-1 block text-[0.76rem] text-text-muted">{d.count}{t.cardsInline}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div key={open} className="home-pop mx-auto mt-8 max-w-[460px] rounded-[18px] border border-line-strong bg-panel p-6 text-center sm:p-8">
        <div className="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-yellow">
          {deck.name}{t.ofOne}{deck.count}
        </div>
        <div className="mt-4 text-[1.9rem] font-bold tracking-[-0.03em]">{card.word}</div>
        {shown ? (
          <p className="home-pop mt-3 text-[1.02rem] leading-[1.5]">{card.def}</p>
        ) : (
          <button
            type="button"
            onClick={() => setShown(true)}
            className="mt-4 rounded-[10px] border border-line-strong px-4 py-2 text-[0.86rem] font-semibold hover:bg-panel-hover"
          >
            {t.showMeaning}
          </button>
        )}
      </div>
    </section>
  );
}
