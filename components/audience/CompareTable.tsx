import { H2, SECTION } from "@/components/product/styles";
import { ACCENT, type Accent } from "@/components/product/accent";

export type CompareRow = { label: string; usual: string; ours: string };

export type CompareTableProps = {
  title: string;
  rows: CompareRow[];
  headers?: { usual: string; ours: string };
  /** Colour of the Study Brew column. Default teal. */
  accent?: Accent;
};

/** Usual way vs Study Brew. A table on wide screens, one card per row on phones. */
export default function CompareTable({
  title,
  rows,
  headers = { usual: "The usual way", ours: "With Study Brew" },
  accent = "teal",
}: CompareTableProps) {
  const a = ACCENT[accent];
  return (
    <section className={SECTION}>
      <h2 className={H2}>{title}</h2>

      <div className="mt-9 hidden overflow-hidden rounded-[18px] border border-line md:block">
        <table className="w-full border-collapse text-left text-[0.95rem]">
          <thead>
            <tr className="border-b border-line text-[0.74rem] font-semibold uppercase tracking-[0.1em]">
              <th className="w-[26%] px-6 py-4" aria-label="Task" />
              <th scope="col" className="px-6 py-4 text-text-muted-2">{headers.usual}</th>
              <th scope="col" className={`${a.wash} px-6 py-4 ${a.text}`}>{headers.ours}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-t border-line">
                <th scope="row" className="px-6 py-4 font-semibold">{r.label}</th>
                <td className="px-6 py-4 text-text-muted">{r.usual}</td>
                <td className={`${a.wash} px-6 py-4 font-medium`}>{r.ours}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="mt-9 flex flex-col gap-3 md:hidden">
        {rows.map((r) => (
          <li key={r.label} className="overflow-hidden rounded-[16px] border border-line">
            <div className="px-5 pb-1 pt-4 font-semibold">{r.label}</div>
            <div className="px-5 pb-3.5 pt-2">
              <div className="text-[0.66rem] font-semibold uppercase tracking-[0.1em] text-text-muted-2">{headers.usual}</div>
              <div className="mt-1 text-[0.92rem] text-text-muted">{r.usual}</div>
            </div>
            <div className={`border-t border-line ${a.wash} px-5 py-3.5`}>
              <div className={`text-[0.66rem] font-semibold uppercase tracking-[0.1em] ${a.text}`}>{headers.ours}</div>
              <div className="mt-1 text-[0.92rem] font-medium">{r.ours}</div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
