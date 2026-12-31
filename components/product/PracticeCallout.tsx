import Link from "@/components/SiteLink";
import { H2, SECTION } from "./styles";
import { ACCENT, type Accent } from "./accent";

export type PracticeCalloutProps = {
  title: string;
  text: string;
  button: { href: string; label: string };
  accent?: Accent;
};

/** A full-width card tinted in the page accent, with one teal button. */
export default function PracticeCallout({ title, text, button, accent = "yellow" }: PracticeCalloutProps) {
  return (
    <section className={SECTION}>
      <div className={`flex flex-col items-start gap-6 rounded-[22px] border p-7 sm:p-10 md:flex-row md:items-center md:justify-between ${ACCENT[accent].soft}`}>
        <div>
          <h2 className={H2}>{title}</h2>
          <p className="mt-3 max-w-[52ch] text-[1rem] leading-[1.65] text-text-primary">{text}</p>
        </div>
        <Link
          href={button.href}
          className="inline-flex shrink-0 items-center justify-center rounded-[12px] border border-teal bg-teal px-[26px] py-3.5 text-[0.92rem] font-semibold text-teal-ink transition-opacity hover:opacity-90"
        >
          {button.label}
        </Link>
      </div>
    </section>
  );
}
