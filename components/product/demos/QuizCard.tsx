"use client";

// One quiz question: picking an answer shows right (teal) or wrong (coral).

import { useState } from "react";
import { getDict, type Locale } from "@/lib/i18n";

const QUESTION = "Where did Luna look when the plane landed?";
const ANSWERS = ["At the airport shop", "At the hawker centre", "At the hotel pool"];
const RIGHT = 1;

export default function QuizCard({ locale = "en" }: { locale?: Locale }) {
  const t = getDict(locale).product.demo.quiz;
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <div className="mx-auto max-w-[520px] rounded-[18px] border border-line bg-panel-2 p-6 text-left sm:p-7">
      <p className="text-[1.08rem] font-semibold leading-[1.45]">{QUESTION}</p>
      <ul className="mt-5 flex flex-col gap-2.5">
        {ANSWERS.map((a, i) => {
          const chosen = picked === i;
          const state = chosen ? (i === RIGHT ? "right" : "wrong") : null;
          return (
            <li key={a}>
              <button
                type="button"
                onClick={() => setPicked(i)}
                aria-pressed={chosen}
                className={`flex w-full items-center justify-between rounded-[10px] border px-4 py-3 text-left text-[0.92rem] transition-colors ${
                  state === "right"
                    ? "border-teal bg-teal/10 text-teal"
                    : state === "wrong"
                      ? "border-coral bg-coral/10 text-coral"
                      : "border-line-strong hover:bg-panel-hover"
                }`}
              >
                {a}
                {state && <span className="text-[0.8rem] font-semibold">{state === "right" ? t.right : t.wrong}</span>}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
