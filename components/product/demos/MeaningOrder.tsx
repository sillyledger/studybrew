// "What you see first" panel for the Dictionary page: the order meanings are shown in.

const ROWS = [
  { name: "Study Brew", text: "Study Brew's own meanings for our stories and reads, and the ones learners pick most.", first: true },
  { name: "Simple", text: "Easier English. Skipped if you use Advanced.", first: false },
  { name: "Advanced", text: "The full dictionary.", first: false },
];

export default function MeaningOrder() {
  return (
    <ol className="flex flex-col gap-3 rounded-[18px] border border-line bg-panel-2 p-5 sm:p-6">
      {ROWS.map((r, i) => (
        <li
          key={r.name}
          className={`flex gap-4 rounded-[12px] border p-4 ${r.first ? "border-purple/40 bg-purple/10" : "border-line bg-background"}`}
        >
          <span
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[0.78rem] font-bold ${
              r.first ? "bg-purple text-ink" : "bg-panel text-text-muted"
            }`}
          >
            {i + 1}
          </span>
          <div className="min-w-0">
            <div className="text-[1rem] font-bold">{r.name}</div>
            <p className="mt-1 text-[0.88rem] leading-[1.55] text-text-muted">{r.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
