// "What you see first" panel for the Dictionary page: the order meanings are shown in.

import { getDict, type Locale } from "@/lib/i18n";

export default function MeaningOrder({ locale = "en" }: { locale?: Locale }) {
  const rows = getDict(locale).product.demo.meaningOrder.rows;
  return (
    <ol className="flex flex-col gap-3 rounded-[18px] border border-line bg-panel-2 p-5 sm:p-6">
      {rows.map((r, i) => {
        const first = i === 0;
        return (
          <li
            key={r.name}
            className={`flex gap-4 rounded-[12px] border p-4 ${first ? "border-purple/40 bg-purple/10" : "border-line bg-background"}`}
          >
            <span
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[0.78rem] font-bold ${
                first ? "bg-purple text-ink" : "bg-panel text-text-muted"
              }`}
            >
              {i + 1}
            </span>
            <div className="min-w-0">
              <div className="text-[1rem] font-bold">{r.name}</div>
              <p className="mt-1 text-[0.88rem] leading-[1.55] text-text-muted">{r.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
