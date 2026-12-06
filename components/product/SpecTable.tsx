import { SoonPill } from "@/components/MegaMenu";
import { H2, SECTION } from "./styles";

export type SpecRow = { label: string; value: string; soon?: boolean };

export type SpecTableProps = {
  title: string;
  rows: SpecRow[];
};

/** A bordered two-column table of facts. */
export default function SpecTable({ title, rows }: SpecTableProps) {
  return (
    <section className={SECTION}>
      <h2 className={H2}>{title}</h2>
      <div className="mt-9 overflow-hidden rounded-[18px] border border-line">
        <table className="w-full border-collapse text-left text-[0.92rem]">
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-t border-line first:border-t-0">
                <th scope="row" className="w-[38%] bg-panel-2 px-4 py-4 align-top font-semibold sm:px-6">
                  {r.label}
                </th>
                <td className="px-4 py-4 text-text-muted sm:px-6">
                  <span className="inline-flex flex-wrap items-center gap-2">
                    {r.value}
                    {r.soon && <SoonPill />}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
