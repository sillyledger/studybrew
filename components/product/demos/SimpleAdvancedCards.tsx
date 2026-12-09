// Simple and Advanced side by side, for the Dictionary page.

const CARDS = [
  {
    name: "Simple",
    tag: "Default",
    points: [
      "Meanings in easier English.",
      "If a word has no Simple meaning, you see the Advanced one.",
    ],
  },
  {
    name: "Advanced",
    tag: null,
    points: [
      "Meanings from the full dictionary.",
      "More detail, and more meanings to choose from.",
    ],
  },
];

export default function SimpleAdvancedCards() {
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {CARDS.map((c) => (
        <li key={c.name} className="flex flex-col rounded-[18px] border border-line bg-panel-2 p-6 sm:p-7">
          <div className="flex items-center gap-3">
            <h3 className="text-[1.4rem]">{c.name}</h3>
            {c.tag && (
              <span className="rounded-full border border-purple/30 bg-purple/10 px-2.5 py-0.5 text-[0.72rem] font-semibold text-purple">
                {c.tag}
              </span>
            )}
          </div>
          <ul className="mt-4 flex flex-col gap-2.5 text-[0.95rem] leading-[1.6] text-text-muted">
            {c.points.map((p) => (
              <li key={p} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-purple" />
                {p}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
