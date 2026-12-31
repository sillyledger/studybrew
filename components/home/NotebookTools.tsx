"use client";

// Home page, "The rest of the notebook": a list of tools on the left (tabs)
// and one preview on the right for the active tool. Plain client code.

import { useRef, useState } from "react";
import Link from "@/components/SiteLink";
import { fmt } from "@/lib/i18n/helpers";
import type { Dict } from "@/lib/i18n/en";
import {
  FolderIcon,
  HeadphonesIcon,
  ImportIcon,
  ListIcon,
  SearchIcon,
} from "@/components/Icons";

const KBD =
  "inline-block rounded-[5px] border border-line-strong px-1.5 py-px text-[0.68rem] text-text-muted";
const ROW =
  "flex items-center gap-3 border-t border-line py-3 text-[0.86rem] first:border-t-0";
const NOTE = "ml-auto text-[0.76rem] text-text-muted-2";

type Text = Dict["home"]["notebookTools"];

function NotebooksPreview({ text }: { text: Text }) {
  return (
    <div>
      {(
        [
          ["bg-blue", "Science class", 12],
          ["bg-coral", "IELTS reading", 8],
          ["bg-yellow", "Work emails", 5],
        ] as const
      ).map(([dot, name, n]) => (
        <div key={name} className={ROW}>
          <span className={`h-2 w-2 shrink-0 rounded-[2px] ${dot}`} />
          {name}
          <span className={NOTE}>{fmt(text.notesCount, { n })}</span>
        </div>
      ))}
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function SearchPreview(_props: { text: Text }) {
  return (
    <div>
      <div className="mb-2 flex items-center gap-2.5 rounded-[10px] border border-line-strong bg-panel-2 px-3 py-2.5 text-[0.86rem]">
        <SearchIcon className="h-4 w-4 shrink-0 text-text-muted" />
        slee
        <span className={`ml-auto ${KBD}`}>⌘K</span>
      </div>
      <div className={ROW}>
        Why we sleep<span className={NOTE}>Science class</span>
      </div>
      <div className={ROW}>
        Sleep and memory<span className={NOTE}>IELTS reading</span>
      </div>
    </div>
  );
}

function WordsPreview({ text }: { text: Text }) {
  return (
    <div className="flex flex-wrap justify-center gap-2.5">
      {(
        [
          ["bg-blue", `${text.wordStates[0]} 14`],
          ["bg-coral", `${text.wordStates[1]} 31`],
          ["bg-teal", `${text.wordStates[2]} 52`],
        ] as const
      ).map(([dot, label]) => (
        <span
          key={label}
          className="flex items-center gap-2 rounded-full border border-line-strong px-3.5 py-1.5 text-[0.84rem]"
        >
          <i className={`h-2 w-2 rounded-full ${dot}`} />
          {label}
        </span>
      ))}
    </div>
  );
}

function StoriesPreview({ text }: { text: Text }) {
  return (
    <Link
      href="/stories"
      aria-label={text.browseStories}
      className="flex items-center gap-3 rounded-[12px] border border-line-strong bg-panel-2 px-3.5 py-3 text-[0.8rem] text-text-muted transition-colors hover:border-text-muted-2"
    >
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-teal text-teal-ink">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="ml-0.5 h-3.5 w-3.5" fill="currentColor">
          <path d="M7 4.5v15l12-7.5z" />
        </svg>
      </span>
      <span className="min-w-0 truncate text-text-primary">Anna misses her train</span>
      <span className="relative h-1 min-w-[32px] flex-1 rounded-full bg-line-strong">
        <span className="absolute inset-y-0 left-0 w-[40%] rounded-full bg-teal" />
      </span>
      <span className="shrink-0 text-text-muted-2">2:14</span>
    </Link>
  );
}

function ExportPreview({ text }: { text: Text }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      {(
        [
          [text.exportCsv.name, text.exportCsv.sub],
          [text.exportExcel.name, text.exportExcel.sub],
        ] as const
      ).map(([name, sub]) => (
        <div
          key={name}
          className="flex-1 rounded-[12px] border border-line-strong bg-panel-2 p-4 text-[0.78rem]"
        >
          <b className="mb-1 block text-[0.9rem] font-semibold">{name}</b>
          <span className="text-text-muted-2">{sub}</span>
        </div>
      ))}
    </div>
  );
}

// Titles and one-line bodies are in `text.tools`, in this order.
const TOOLS = [
  { id: "notebooks", icon: FolderIcon, preview: NotebooksPreview },
  { id: "search", icon: SearchIcon, preview: SearchPreview },
  { id: "words", icon: ListIcon, preview: WordsPreview },
  { id: "stories", icon: HeadphonesIcon, preview: StoriesPreview },
  { id: "export", icon: ImportIcon, preview: ExportPreview },
];

export default function NotebookTools({ text }: { text: Text }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const tool = TOOLS[active];
  const Preview = tool.preview;

  // Tabs pattern: arrow keys (and Home/End) move between items.
  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = TOOLS.length - 1;
    const next =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? active === last ? 0 : active + 1
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? active === 0 ? last : active - 1
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8 min-[900px]:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] min-[900px]:items-center min-[900px]:gap-14">
      <div
        role="tablist"
        aria-label={text.aria}
        aria-orientation="vertical"
        onKeyDown={onKeyDown}
        className="flex flex-col gap-1.5"
      >
        {TOOLS.map((t, i) => {
          const on = i === active;
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tool-tab-${t.id}`}
              aria-selected={on}
              aria-controls="tool-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              className={`flex items-start gap-3.5 rounded-[14px] border px-4 py-3.5 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal ${
                on
                  ? "border-line bg-panel"
                  : "border-transparent hover:bg-panel-2"
              }`}
            >
              <Icon
                className={`mt-0.5 h-[18px] w-[18px] shrink-0 transition-colors ${
                  on ? "text-teal" : "text-text-muted-2"
                }`}
              />
              <span className="min-w-0">
                <span
                  className={`block text-[0.98rem] font-semibold ${
                    on ? "text-text-primary" : "text-text-muted"
                  }`}
                >
                  {text.tools[i].title}
                </span>
                {on && (
                  <span className="mt-1 block text-[0.84rem] leading-[1.5] text-text-muted">
                    {text.tools[i].body}
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id="tool-panel"
        aria-labelledby={`tool-tab-${tool.id}`}
        className="flex min-h-[240px] items-center justify-center rounded-[20px] border border-line bg-panel p-6 min-[900px]:min-h-[380px] md:p-10"
      >
        <div key={tool.id} className="home-fade w-full min-w-0 max-w-[420px]">
          <Preview text={text} />
        </div>
      </div>
    </div>
  );
}
