"use client";

// Four steps from a course PDF to a short review, joined by a blue line that
// fills when the row scrolls into view. Vertical on phones.

import { FileIcon, PencilIcon, BookmarkIcon, CupIcon } from "@/components/Icons";
import { fmt } from "@/lib/i18n/helpers";
import type { Dict } from "@/lib/i18n/en";
import { useInView } from "./useInView";

const CARD = "relative z-10 flex flex-col rounded-[14px] border border-line bg-panel-2 p-4";

export default function StudyPipeline({ text }: { text: Dict["pictureLabels"]["student"] }) {
  const [ref, on] = useInView<HTMLOListElement>();
  const steps = [
    {
      icon: <FileIcon className="h-4 w-4" />,
      body: (
        <>
          <span className="block truncate text-[0.88rem] font-semibold">Biology_Unit3.pdf</span>
          <span className="mt-0.5 block text-[0.76rem] text-text-muted">{fmt(text.pages, { a: 12, b: 20 })}</span>
        </>
      ),
    },
    {
      icon: <PencilIcon className="h-4 w-4" />,
      body: (
        <>
          <span className="block text-[0.88rem] font-semibold">Unit 3: Cells</span>
          <span className="mt-1 block text-[0.78rem] leading-[1.6] text-text-muted">
            Every <span className="border-b-2 border-blue text-text-primary">membrane</span> protects the{" "}
            <span className="border-b-2 border-blue text-text-primary">nucleus</span>.
          </span>
        </>
      ),
    },
    {
      icon: <BookmarkIcon className="h-4 w-4" />,
      body: (
        <>
          <span className="block text-[1.4rem] font-bold leading-none text-blue">14</span>
          <span className="mt-1 block text-[0.78rem] text-text-muted">{text.wordsSaved}</span>
        </>
      ),
    },
    {
      icon: <CupIcon className="h-4 w-4" />,
      body: (
        <>
          <span className="block text-[0.88rem] font-semibold">{text.review}</span>
          <span className="mt-0.5 block text-[0.76rem] text-text-muted">{fmt(text.minutes, { n: 5 })}</span>
        </>
      ),
    },
  ];
  return (
    <ol ref={ref} className="relative mx-auto grid max-w-[980px] gap-5 md:grid-cols-4 md:gap-6">
      {/* Track and fill: across on wide screens, down on phones. */}
      <span aria-hidden="true" className="absolute bottom-12 left-[27px] top-6 w-0.5 bg-line md:bottom-auto md:left-[12.5%] md:right-[12.5%] md:top-[27px] md:h-0.5 md:w-auto" />
      <span
        aria-hidden="true"
        className={`absolute left-[27px] top-6 w-0.5 origin-top bg-blue transition-transform duration-[1400ms] ease-out md:left-[12.5%] md:right-[12.5%] md:top-[27px] md:h-0.5 md:w-auto md:origin-left ${
          on ? "scale-100" : "scale-y-0 md:scale-x-0 md:scale-y-100"
        } bottom-12 md:bottom-auto`}
      />
      {steps.map((s, i) => (
        <li key={i} className="flex items-start gap-4 md:flex-col md:items-center md:gap-3 md:text-center">
          <span
            className={`relative z-10 flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-full border-2 bg-background text-[0.8rem] font-bold transition-colors duration-500 ${
              on ? "border-blue text-blue" : "border-line text-text-muted"
            }`}
            style={{ transitionDelay: on ? `${i * 330}ms` : "0ms" }}
          >
            {s.icon}
          </span>
          <div className={`${CARD} min-w-0 flex-1 md:w-full`}>{s.body}</div>
        </li>
      ))}
    </ol>
  );
}
