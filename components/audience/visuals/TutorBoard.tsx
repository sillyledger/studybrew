// Static preview of the planned tutor plan: classes on the left, lesson
// words and a shared deck on the right. Not interactive, not live. The labels are
// in the page's language; the lesson words stay English.

import { fmt, getDict, type Locale } from "@/lib/i18n";

const WORDS = ["hawker centre", "sparkle", "spicy", "landed", "stalls"];

export default function TutorBoard({ locale }: { locale: Locale }) {
  const t = getDict(locale).pictureLabels.tutor;
  const classes = [
    { name: t.class, sub: fmt(t.students, { n: 12 }), on: true },
    { name: "Anna", sub: t.private },
    { name: t.group, sub: fmt(t.students, { n: 6 }) },
  ];
  return (
    <div className="grid md:grid-cols-[220px_minmax(0,1fr)]">
      <aside className="border-b border-line p-4 md:border-b-0 md:border-r">
        <div className="mb-2 px-2 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-text-muted-2">{t.classes}</div>
        <ul className="flex flex-col gap-1">
          {classes.map((c) => (
            <li key={c.name} className={`rounded-[9px] px-3 py-2.5 text-[0.86rem] ${c.on ? "bg-panel text-text-primary" : "text-text-muted"}`}>
              <span className="font-semibold">{c.name}</span>
              <span className="text-text-muted"> · {c.sub}</span>
            </li>
          ))}
        </ul>
      </aside>
      <div className="grid gap-4 p-5 sm:p-6 lg:grid-cols-[minmax(0,1fr)_220px]">
        <div className="rounded-[14px] border border-line bg-panel p-4">
          <div className="text-[0.95rem] font-bold">{fmt(t.lessonWords, { n: 14 })}</div>
          <ul className="mt-3 flex flex-wrap gap-2">
            {WORDS.map((w) => (
              <li key={w} className="rounded-full border border-line-strong px-2.5 py-1 text-[0.8rem]">
                {w}
              </li>
            ))}
          </ul>
          <span className="mt-4 inline-flex rounded-[10px] bg-teal px-4 py-2 text-[0.84rem] font-semibold text-teal-ink">{t.send}</span>
        </div>
        <div className="self-start rounded-[14px] border border-teal/35 bg-teal/[0.06] p-4">
          <div className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-teal">{t.sharedDeck}</div>
          <div className="mt-2 text-[0.95rem] font-bold">{fmt(t.unitWords, { n: 4 })}</div>
          <div className="mt-0.5 text-[0.8rem] text-text-muted">{fmt(t.cards, { n: 20 })}</div>
        </div>
      </div>
    </div>
  );
}
