import Section from "./Section";
import { ACCENT, type Accent } from "./accent";

export type ReturnTimelineProps = {
  title: string;
  /** Each point: a short label ("Today") and what happens. */
  points: { when: string; what: string }[];
  /** Line under the timeline. */
  sub?: string;
  accent?: Accent;
};

/** A row of points on a line (a column on phones). */
export default function ReturnTimeline({ title, points, sub, accent = "coral" }: ReturnTimelineProps) {
  const a = ACCENT[accent];
  return (
    <Section title={title} sub={sub} subBelow>
      <ol className="relative grid gap-8 md:grid-cols-3 md:gap-6">
        <span aria-hidden="true" className="absolute bottom-2 left-[7px] top-2 w-px bg-line-strong md:bottom-auto md:left-2 md:right-2 md:top-[7px] md:h-px md:w-auto" />
        {points.map((p, i) => (
          <li key={p.when} className="relative pl-9 md:pl-0 md:pt-10">
            <span
              aria-hidden="true"
              className={`absolute left-0 top-0.5 h-[15px] w-[15px] rounded-full border-2 ${a.border} ${i === 0 ? a.bg : "bg-background"} md:top-0`}
            />
            <div className={`text-[0.78rem] font-bold uppercase tracking-[0.12em] ${a.text}`}>{p.when}</div>
            <p className="mt-1.5 text-[1.05rem] leading-[1.5]">{p.what}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
