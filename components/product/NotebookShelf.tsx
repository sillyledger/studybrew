import { SearchIcon } from "@/components/Icons";
import Section from "./Section";
import { getDict, type Locale } from "@/lib/i18n";

export type Notebook = { name: string; notes: number; tab: string };

export type NotebookShelfProps = {
  title: string;
  sub?: string;
  notebooks: Notebook[];
  /** What's typed in the ⌘K search bar, and the notes it finds. */
  search: { query: string; results: { title: string; notebook: string }[] };
  /** Text colour class for the search highlight. */
  highlight?: string;
  /** Language of the "notes" label (default English). */
  locale?: Locale;
};

/** Notebooks with coloured folder tabs, under a ⌘K search bar. */
export default function NotebookShelf({ title, sub, notebooks, search, highlight = "text-blue", locale = "en" }: NotebookShelfProps) {
  const t = getDict(locale).product.demo.notebook;
  return (
    <Section title={title} sub={sub}>
      <div className="rounded-[20px] border border-line bg-panel-2 p-5 sm:p-7">
        <div className="mx-auto max-w-[560px] overflow-hidden rounded-[12px] border border-line-strong bg-background">
          <div className="flex items-center gap-2.5 border-b border-line px-4 py-3 text-[0.92rem]">
            <SearchIcon className="h-4 w-4 shrink-0 text-text-muted" />
            <span className="min-w-0 flex-1 truncate">
              {search.query}
              <span className="ml-px inline-block h-4 w-px animate-pulse bg-text-primary align-middle" />
            </span>
            <span className="shrink-0 rounded border border-line px-1.5 py-0.5 text-[0.68rem] text-text-muted-2">⌘K</span>
          </div>
          <ul>
            {search.results.map((r) => (
              <li key={r.title} className="flex items-center justify-between gap-3 border-t border-line px-4 py-2.5 text-[0.84rem] first:border-t-0">
                <span className="min-w-0 truncate">
                  <span className={`font-semibold ${highlight}`}>{r.title.slice(0, search.query.length)}</span>
                  {r.title.slice(search.query.length)}
                </span>
                <span className="shrink-0 text-[0.74rem] text-text-muted">{r.notebook}</span>
              </li>
            ))}
          </ul>
        </div>

        <ul className="mt-8 grid gap-4 sm:grid-cols-3">
          {notebooks.map((n) => (
            <li key={n.name} className="relative pt-3">
              <span className={`absolute left-4 top-0 h-4 w-16 rounded-t-[8px] ${n.tab}`} aria-hidden="true" />
              <div className="relative rounded-[14px] border border-line bg-panel p-5">
                <div className="text-[1rem] font-bold">{n.name}</div>
                <div className="mt-1 text-[0.82rem] text-text-muted">{n.notes}{t.notes}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
