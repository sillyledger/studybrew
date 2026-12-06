// Static preview of the planned tutor plan: classes on the left, lesson
// words and a shared deck on the right. Not interactive, not live.

const CLASSES = [
  { name: "Class 3B", sub: "12 students", on: true },
  { name: "Anna", sub: "private" },
  { name: "Saturday group", sub: "6 students" },
];

const WORDS = ["hawker centre", "sparkle", "spicy", "landed", "stalls"];

export default function TutorBoard() {
  return (
    <div className="grid md:grid-cols-[220px_minmax(0,1fr)]">
      <aside className="border-b border-line p-4 md:border-b-0 md:border-r">
        <div className="mb-2 px-2 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-text-muted-2">Classes</div>
        <ul className="flex flex-col gap-1">
          {CLASSES.map((c) => (
            <li key={c.name} className={`rounded-[9px] px-3 py-2.5 text-[0.86rem] ${c.on ? "bg-panel text-text-primary" : "text-text-muted"}`}>
              <span className="font-semibold">{c.name}</span>
              <span className="text-text-muted"> · {c.sub}</span>
            </li>
          ))}
        </ul>
      </aside>
      <div className="grid gap-4 p-5 sm:p-6 lg:grid-cols-[minmax(0,1fr)_220px]">
        <div className="rounded-[14px] border border-line bg-panel p-4">
          <div className="text-[0.95rem] font-bold">Lesson 14 words</div>
          <ul className="mt-3 flex flex-wrap gap-2">
            {WORDS.map((w) => (
              <li key={w} className="rounded-full border border-line-strong px-2.5 py-1 text-[0.8rem]">
                {w}
              </li>
            ))}
          </ul>
          <span className="mt-4 inline-flex rounded-[10px] bg-teal px-4 py-2 text-[0.84rem] font-semibold text-teal-ink">Send to review</span>
        </div>
        <div className="self-start rounded-[14px] border border-teal/35 bg-teal/[0.06] p-4">
          <div className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-teal">Shared deck</div>
          <div className="mt-2 text-[0.95rem] font-bold">Unit 4 words</div>
          <div className="mt-0.5 text-[0.8rem] text-text-muted">20 cards</div>
        </div>
      </div>
    </div>
  );
}
