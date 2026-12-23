import { SoonPill } from "@/components/MegaMenu";
import { H2, SECTION } from "./styles";

/** One fact. Two-column tables use `value`; tables with `headers` use `values` (one per column after the label). */
export type SpecRow = { label: string; value?: string; values?: string[]; soon?: boolean };

export type SpecTableProps = {
  title: string;
  rows: SpecRow[];
  /** Column headings, e.g. ["", "Free", "Plus"]. Leave out for a two-column table. */
  headers?: string[];
  /** Small line under the table. */
  note?: React.ReactNode;
  /** Text of the "soon" pill (default English "Soon"). */
  soonLabel?: string;
  /** Text gap before the Soon pill, for locales that need one. */
  spaceBeforeSoon?: string;
};

/** A bordered two-column table of facts. */
export default function SpecTable({ title, rows, headers, note, soonLabel, spaceBeforeSoon }: SpecTableProps) {
  return (
    <section className={SECTION}>
      <h2 className={H2}>{title}</h2>
      <div className="mt-9 overflow-hidden rounded-[18px] border border-line">
        <table className="w-full border-collapse text-left text-[0.92rem]">
          {headers && (
            <thead>
              <tr className="border-b border-line bg-panel-2 text-[0.74rem] font-semibold uppercase tracking-[0.08em] text-text-muted-2">
                {headers.map((h, i) => (
                  <th key={i} scope="col" className="px-2.5 py-3.5 sm:px-6">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
          )}
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-t border-line first:border-t-0">
                <th scope="row" className={`${headers ? "w-[36%] sm:w-[40%]" : "w-[38%]"} bg-panel-2 px-3 py-4 align-top font-semibold hyphens-auto break-words [hyphenate-limit-chars:14_5_5] sm:px-6`}>
                  {r.label}
                </th>
                {(r.values ?? [r.value ?? ""]).map((v, i) => (
                  <td key={i} className="px-2.5 py-4 text-text-muted sm:px-6">
                    <span className="inline-flex flex-wrap items-center gap-2">
                      {v}
                      {r.soon && spaceBeforeSoon}
                      {r.soon && <SoonPill label={soonLabel} />}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && <p className="mt-3 text-[0.8rem] text-text-muted">{note}</p>}
    </section>
  );
}
