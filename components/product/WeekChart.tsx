"use client";

import { useState } from "react";
import Section from "./Section";
import { fmt, getDict, type Locale } from "@/lib/i18n";

export type WeekChartProps = {
  title: string;
  /** Words learned per day, Monday first. */
  days: number[];
  streak: number;
  goals?: number[];
  defaultGoal?: number;
};

/** A 7-day bar chart with a streak chip and a daily goal switch. */
export default function WeekChart({ title, days, streak, goals = [3, 5, 10], defaultGoal = 5, locale = "en" }: WeekChartProps & { locale?: Locale }) {
  const t = getDict(locale).product.demo.week;
  const [goal, setGoal] = useState(defaultGoal);
  const max = Math.max(...days, ...goals);
  return (
    <Section title={title}>
      <div className="rounded-[20px] border border-line bg-panel-2 p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-coral">{t.learnedThisWeek}</span>
          <span className="rounded-full border border-coral/30 bg-coral/10 px-3 py-1 text-[0.78rem] font-semibold text-coral">
            {locale === "en" ? <>{streak} day streak</> : fmt(t.streakMany, { n: streak })}
          </span>
        </div>

        <div role="img" aria-label={fmt(t.chartAria, { days: days.join(", "), goal })} className="mt-6">
          <div className="relative flex h-[150px] items-end gap-2 sm:gap-4">
            <span
              aria-hidden="true"
              className="absolute inset-x-0 border-t border-dashed border-text-muted-2 transition-[bottom] duration-300"
              style={{ bottom: `${(goal / max) * 100}%` }}
            />
            {days.map((n, i) => (
              <div key={i} className="flex h-full flex-1 items-end justify-center">
                <div
                  className={`w-full max-w-[44px] rounded-t-[6px] transition-colors ${n >= goal ? "bg-coral" : "bg-coral/35"}`}
                  style={{ height: `${(n / max) * 100}%` }}
                />
              </div>
            ))}
          </div>
          <div className="mt-2 flex gap-2 border-t border-line pt-2 sm:gap-4" aria-hidden="true">
            {days.map((n, i) => (
              <div key={i} className="flex-1 text-center">
                <div className="text-[0.74rem] font-semibold tabular-nums">{n}</div>
                <div className="text-[0.66rem] text-text-muted-2">{t.days[i]}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-5 text-[0.86rem]">
          <span className="text-text-muted">{t.dailyGoal}</span>
          <div role="radiogroup" aria-label={t.dailyGoal} className="inline-flex rounded-[10px] border border-line bg-background p-1">
            {goals.map((g) => (
              <button
                key={g}
                type="button"
                role="radio"
                aria-checked={goal === g}
                onClick={() => setGoal(g)}
                className={`rounded-[7px] px-3.5 py-1 text-[0.82rem] font-semibold tabular-nums transition-colors ${
                  goal === g ? "bg-coral text-ink" : "text-text-muted hover:text-text-primary"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
          <span className="text-text-muted">{t.wordsADay}</span>
        </div>
      </div>
    </Section>
  );
}
