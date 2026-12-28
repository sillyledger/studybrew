// Static preview of the planned tutor plan: one private folder per student on
// the left, the notes in the open folder on the right. Not interactive, not
// live. The labels are in the page's language; the lesson text stays English.

import { fmt, getDict, type Locale } from "@/lib/i18n";

const STUDENTS = ["Anna", "Daniel", "Lisa"];
const OPEN = STUDENTS[0];

const PILL = "shrink-0 rounded-full border px-2.5 py-0.5 text-[0.72rem] font-semibold";

function Marked({ children }: { children: string }) {
  return <mark className="rounded-[4px] bg-teal/20 px-1 py-0.5 text-text-primary">{children}</mark>;
}

export default function TutorBoard({ locale }: { locale: Locale }) {
  const t = getDict(locale).pictureLabels.tutor;
  return (
    <div className="grid md:grid-cols-[220px_minmax(0,1fr)]">
      <aside className="border-b border-line p-4 md:border-b-0 md:border-r">
        <div className="mb-2 px-2 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-text-muted-2">{t.students}</div>
        <ul className="flex flex-col gap-1">
          {STUDENTS.map((name) => (
            <li key={name} className={`rounded-[9px] px-3 py-2.5 text-[0.86rem] font-semibold ${name === OPEN ? "bg-panel text-text-primary" : "text-text-muted"}`}>
              {name}
            </li>
          ))}
        </ul>
      </aside>
      <ul className="grid gap-4 p-5 sm:p-6 lg:grid-cols-[minmax(0,1fr)_260px]">
        <li className="rounded-[14px] border border-teal/35 bg-teal/[0.06] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[0.95rem] font-bold">{fmt(t.lesson, { n: 14 })}</span>
            <span className={`${PILL} border-teal/30 bg-teal/10 text-teal`}>{fmt(t.sees, { name: OPEN })}</span>
          </div>
          <p lang="en" className="mt-3 text-[0.95rem] leading-[1.8] text-text-muted">
            We ate at a <Marked>hawker centre</Marked> last night. The soup was very <Marked>spicy</Marked>, and the city
            lights began to <Marked>sparkle</Marked>.
          </p>
        </li>
        <li className="self-start rounded-[14px] border border-line bg-panel p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[0.95rem] font-bold">{t.privateNotes}</span>
            <span className={`${PILL} border-line-strong text-text-muted`}>{t.onlyYou}</span>
          </div>
        </li>
      </ul>
    </div>
  );
}
