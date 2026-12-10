// A small spreadsheet: an exported deck.

const ROWS = [
  ["significant", "large or important", "IELTS week 3"],
  ["evidence", "facts that show something is true", "IELTS week 3"],
  ["approach", "a way of doing something", "IELTS week 3"],
  ["trend", "a general change over time", "IELTS week 3"],
];

import { getDict, type Locale } from "@/lib/i18n";

export default function SheetPreview({ locale = "en" }: { locale?: Locale }) {
  const t = getDict(locale).product.demo.sheet;
  return (
    <div className="overflow-hidden rounded-[14px] border border-line bg-panel-2">
      <div className="flex items-center gap-2 border-b border-line px-4 py-2.5 text-[0.74rem] text-text-muted">
        <span className="rounded bg-yellow/15 px-1.5 py-0.5 text-[0.62rem] font-bold text-yellow">XLSX</span>
        ielts-week-3.xlsx
      </div>
      <table className="w-full table-fixed border-collapse text-left text-[0.74rem]">
        <thead>
          <tr className="bg-panel text-[0.64rem] font-semibold uppercase tracking-[0.1em] text-text-muted-2">
            <th className="w-[28%] border-r border-line px-3 py-2 font-semibold">{t.word}</th>
            <th className="border-r border-line px-3 py-2 font-semibold">{t.meaning}</th>
            <th className="w-[30%] px-3 py-2 font-semibold">{t.deck}</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((r) => (
            <tr key={r[0]} className="border-t border-line align-top">
              <td className="border-r border-line px-3 py-2 font-semibold">{r[0]}</td>
              <td className="border-r border-line px-3 py-2 text-text-muted">{r[1]}</td>
              <td className="px-3 py-2 text-text-muted">{r[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
