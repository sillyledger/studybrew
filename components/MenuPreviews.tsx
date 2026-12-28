"use client";

// Small previews for the mega menu's right column, drawn with HTML and CSS
// (no images). Keyed by the menu item's slug (lib/site-menus.ts). The labels
// come from the page's language; sample content (story lines, definitions,
// deck names) stays English.

import { CheckIcon } from "@/components/Icons";
import { useLocaleText } from "@/components/LocaleProvider";
import type { Dict } from "@/lib/i18n/en";
import { fmt } from "@/lib/i18n/helpers";
import { TUTOR_LESSON, TUTOR_LESSON_PARTS_SHORT, TUTOR_STUDENTS } from "@/lib/tutor-sample";

const CHIP =
  "inline-flex items-center rounded-full border border-line-strong px-2.5 py-1 text-[0.7rem] font-medium text-text-primary";

const PILL = "shrink-0 rounded-full border px-1.5 py-px text-[0.64rem] font-semibold";

function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2 text-[0.76rem] text-text-primary">
      {items.map((t) => (
        <li key={t} className="flex items-center gap-2">
          <CheckIcon className="h-3.5 w-3.5 shrink-0 text-teal" />
          {t}
        </li>
      ))}
    </ul>
  );
}

function MiniPlayer({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="flex items-center gap-3 rounded-[10px] border border-line bg-panel-2 p-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal text-teal-ink">
        <svg viewBox="0 0 24 24" className="ml-0.5 h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
          <path d="M7 4.5v15l12-7.5z" />
        </svg>
      </span>
      <div className="min-w-0 flex-1">
        <div className="truncate text-[0.76rem] font-semibold text-text-primary">{title}</div>
        <div className="mt-0.5 text-[0.66rem] text-text-muted">{sub}</div>
        <div className="mt-2 h-1 overflow-hidden rounded-full bg-line">
          <div className="h-full w-[38%] rounded-full bg-teal" />
        </div>
      </div>
    </div>
  );
}

function previewFor(slug: string, p: Dict["previews"], tutor: Dict["pictureLabels"]["tutor"]): React.ReactNode {
  const previews: Record<string, React.ReactNode> = {
  "tap-a-word": (
    <div className="relative pb-1 text-[0.8rem] leading-[1.7] text-text-primary">
      <p>
        After school, Luna walks to the{" "}
        <span className="rounded bg-teal/20 px-1 text-teal">hawker centre</span> for dinner.
      </p>
      <div className="mt-2 rounded-[10px] border border-line-strong bg-panel-2 p-2.5 shadow-[0_10px_24px_-12px_rgba(0,0,0,0.6)]">
        <div className="text-[0.72rem] leading-[1.45] text-text-primary">a place with many small food stalls</div>
        <span className="mt-2 inline-flex rounded-md bg-teal px-2 py-0.5 text-[0.66rem] font-semibold text-teal-ink">
          {p.saveWord}
        </span>
      </div>
    </div>
  ),
  dictionary: (
    <div className="text-[0.76rem] text-text-primary">
      <div className="text-[1.05rem] font-bold">bank</div>
      <div className="mt-2 flex flex-col gap-1.5">
        <div className="rounded-[8px] border border-purple/40 bg-purple/10 p-2 leading-[1.4]">
          <span className="mb-1 inline-flex rounded bg-purple px-1.5 py-px text-[0.6rem] font-bold text-ink">
            {p.shownFirst}
          </span>
          <div>the land along the side of a river</div>
        </div>
        <div className="rounded-[8px] border border-line bg-panel-2 p-2 leading-[1.4] text-text-muted">
          a place where people keep their money
        </div>
      </div>
    </div>
  ),
  "notes-and-import": (
    <div className="flex flex-wrap gap-2">
      {p.importChips.map((c) => (
        <span key={c} className={CHIP}>
          {c}
        </span>
      ))}
    </div>
  ),
  "words-and-review": (
    <div className="rounded-[10px] border border-line bg-panel-2 p-3 text-center">
      <div className="py-2 text-[1.1rem] font-bold text-text-primary">sparkle</div>
      <div className="mt-2 grid grid-cols-3 gap-1.5 text-[0.66rem] font-semibold">
        <span className="rounded-md bg-coral/15 py-1 text-coral">{p.again}</span>
        <span className="rounded-md bg-teal/15 py-1 text-teal">{p.good}</span>
        <span className="rounded-md bg-blue/15 py-1 text-blue">{p.easy}</span>
      </div>
    </div>
  ),
  flashcards: (
    <div className="grid grid-cols-2 gap-2">
      {[
        ["Travel", 24, "bg-teal"],
        ["Food", 30, "bg-yellow"],
        ["Work", 18, "bg-blue"],
        ["My words", 42, "bg-coral"],
      ].map(([name, n, dot]) => (
        <div key={name as string} className="rounded-[8px] border border-line bg-panel-2 p-2">
          <span className={`block h-1 w-5 rounded-full ${dot}`} />
          <div className="mt-1.5 text-[0.72rem] font-semibold text-text-primary">{name}</div>
          <div className="text-[0.64rem] text-text-muted">{fmt(p.cards, { n: n as number })}</div>
        </div>
      ))}
    </div>
  ),
  "stories-and-reads": <MiniPlayer title="Luna in Singapore" sub="Story Brew · B1–B2" />,
  learners: (
    <Checklist items={p.learnersChecklist} />
  ),
  "mainland-china": (
    <Checklist items={p.chinaChecklist} />
  ),
  students: (
    <div>
      <div className="flex items-center gap-2 text-[0.78rem] font-semibold text-text-primary">
        <span className="rounded bg-blue/15 px-1.5 py-0.5 text-[0.62rem] font-bold text-blue">PDF</span>
        {p.importPdf}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <span className={CHIP}>{p.pagesRange}</span>
        <span className={CHIP}>{p.splitByChapter}</span>
      </div>
    </div>
  ),
  parents: <MiniPlayer title="Story Valley for Kids" sub={p.parentsSub} />,
  // The labels are the ones of the preview on /for/tutors, so the two match.
  tutors: (
    <div className="flex flex-col gap-1.5">
      <div className="rounded-[8px] border border-teal/35 bg-teal/[0.06] p-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[0.74rem] font-semibold text-text-primary">{fmt(tutor.lesson, { n: TUTOR_LESSON })}</span>
          <span className={`${PILL} border-teal/30 bg-teal/10 text-teal`}>{fmt(tutor.sees, { name: TUTOR_STUDENTS[0] })}</span>
        </div>
        <p lang="en" className="mt-1 text-[0.72rem] leading-[1.6] text-text-muted">
          {TUTOR_LESSON_PARTS_SHORT.map((part, i) =>
            i % 2 ? (
              <mark key={i} className="rounded bg-teal/20 px-1 text-text-primary">
                {part}
              </mark>
            ) : (
              part
            ),
          )}
        </p>
      </div>
      <div className="flex items-center justify-between gap-1 rounded-[8px] border border-line bg-panel-2 p-2">
        <span className="text-[0.74rem] font-semibold text-text-primary">{tutor.privateNotes}</span>
        <span className={`${PILL} border-line-strong text-text-muted`}>{tutor.onlyYou}</span>
      </div>
    </div>
  ),
  };
  return previews[slug];
}

/** A small app window with the preview for `slug` inside. */
export default function MenuPreview({ slug }: { slug: string }) {
  const { previews, tutorPicture } = useLocaleText();
  return (
    <div className="overflow-hidden rounded-[12px] border border-line bg-background">
      <div className="flex gap-1.5 border-b border-line px-3 py-2" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-line-strong" />
        <span className="h-2 w-2 rounded-full bg-line-strong" />
        <span className="h-2 w-2 rounded-full bg-line-strong" />
      </div>
      <div className="flex min-h-[148px] flex-col justify-center p-4">{previewFor(slug, previews, tutorPicture)}</div>
    </div>
  );
}
