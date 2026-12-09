"use client";

// Dictionary page demo: pick the meaning that fits a saved word, then see it
// listed first for the next learner. Static example data, no counts.

import { useState } from "react";
import { CheckIcon } from "@/components/Icons";

const WORD = "bank";

const MEANINGS = [
  { pos: "noun", text: "a place where people keep their money" },
  { pos: "noun", text: "the land along the side of a river" },
] as const;

export default function MeaningPickDemo() {
  const [picked, setPicked] = useState<number | null>(null);
  const order = picked === null ? [] : [picked, ...MEANINGS.map((_, i) => i).filter((i) => i !== picked)];

  return (
    <div className="grid gap-8 p-6 md:grid-cols-2 md:gap-12 md:p-10">
      {/* Step 1: choose */}
      <div className="min-w-0">
        <div className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-text-muted-2">Your note</div>
        <p className="mt-3 text-[1.2rem] leading-[1.7] md:text-[1.3rem]">
          We sat on the{" "}
          <span className="rounded bg-purple/20 px-1.5 font-semibold text-purple">{WORD}</span> and watched the boats go by.
        </p>

        <p id="pick-label" className="mt-7 text-[0.9rem] font-semibold">
          Change meaning: which one fits?
        </p>
        <div role="radiogroup" aria-labelledby="pick-label" className="mt-3 flex flex-col gap-2.5">
          {MEANINGS.map((m, i) => {
            const on = picked === i;
            return (
              <button
                key={m.text}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setPicked(i)}
                className={`flex items-start gap-3 rounded-[12px] border px-4 py-3 text-left transition-colors ${
                  on ? "border-purple bg-purple/10" : "border-line bg-background hover:border-line-strong"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                    on ? "border-purple bg-purple text-ink" : "border-line-strong"
                  }`}
                >
                  {on && <CheckIcon className="h-2.5 w-2.5" />}
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.95rem] leading-[1.5]">{m.text}</span>
                  <span className="mt-0.5 block text-[0.76rem] text-text-muted">{m.pos}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 2: what happens next */}
      <div aria-live="polite" className="min-w-0 rounded-[16px] border border-line bg-background p-5 md:p-6">
        {picked === null ? (
          <p className="flex min-h-[10rem] items-center text-[0.95rem] leading-[1.6] text-text-muted">
            Tap a meaning. We&apos;ll show what happens to it next.
          </p>
        ) : (
          <>
            <p className="flex items-center gap-2 text-[0.9rem] font-semibold text-purple">
              <CheckIcon className="h-4 w-4 shrink-0" />
              Your word is saved with this meaning.
            </p>
            <p className="mt-5 text-[0.9rem] leading-[1.6] text-text-muted">
              When enough learners pick the same meaning, it is shown first to the next learner who looks up{" "}
              <b className="font-semibold text-text-primary">{WORD}</b>:
            </p>
            <ol className="mt-3 flex flex-col gap-2">
              {order.map((i, n) => (
                <li
                  key={i}
                  className={`rounded-[10px] border px-3.5 py-2.5 text-[0.9rem] leading-[1.5] ${
                    n === 0 ? "border-purple/40 bg-purple/10" : "border-line text-text-muted"
                  }`}
                >
                  {n === 0 && (
                    <span className="mb-1 mr-2 inline-flex rounded bg-purple px-1.5 py-px text-[0.64rem] font-bold text-ink">
                      Shown first
                    </span>
                  )}
                  {MEANINGS[i].text}
                </li>
              ))}
            </ol>
            <button
              type="button"
              onClick={() => setPicked(null)}
              className="mt-5 text-[0.84rem] font-semibold text-purple underline-offset-4 hover:underline"
            >
              Start again
            </button>
          </>
        )}
      </div>
    </div>
  );
}
