import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import WaitlistForm from "@/components/WaitlistForm";
import { CheckIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Tutors | Study Brew",
  description: "Tutor plans for Study Brew are coming soon. Join the waitlist to hear when they open.",
};

const POINTS = [
  "Share stories and decks with a class",
  "See which words your students save",
  "Set reading for the week",
];

export default function TutorsPage() {
  return (
    <PageShell title="Study Brew for tutors" line="Share stories and decks with your students. Coming soon.">
      <section className="mx-auto max-w-[560px] rounded-[18px] border border-line bg-panel-2 p-7 sm:p-9">
        <ul className="flex flex-col gap-3.5">
          {POINTS.map((p) => (
            <li key={p} className="flex items-start gap-3 text-[1rem] leading-[1.5]">
              <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-teal" />
              {p}
            </li>
          ))}
        </ul>
        <p className="mt-7 border-t border-line pt-6 text-[1rem] leading-[1.6]">
          Tutor plans are in the works. Join the waitlist and we&apos;ll let you know when it opens.
        </p>
        <WaitlistForm list="tutor" tone="light" submitLabel="Join waitlist" note={null} className="mt-5 w-full" />
      </section>
    </PageShell>
  );
}
