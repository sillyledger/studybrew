import Link from "next/link";
import { SignupButton } from "@/components/FinalCta";
import { BTN_GHOST, BTN_PRIMARY } from "./styles";
import { ACCENT, type Accent } from "./accent";

export type FeatureHeroProps = {
  /** Eyebrow after "PRODUCT /", e.g. "Tap a word". */
  eyebrow: string;
  title: string;
  lead: string;
  /** Secondary button (e.g. "Try it below" to "#demo"). */
  secondary?: { href: string; label: string };
  /** Pill tags under the buttons, each with a small teal dot. */
  tags?: string[];
  /** Colour of the eyebrow and the tag dots. Default teal. */
  accent?: Accent;
};

export default function FeatureHero({ eyebrow, title, lead, secondary, tags = [], accent = "teal" }: FeatureHeroProps) {
  return (
    <section className="pt-14 text-center md:pt-[92px]">
      <div className={`text-[0.7rem] font-semibold uppercase tracking-[0.16em] ${ACCENT[accent].text}`}>
        <Link href="/product" className="underline-offset-4 hover:underline">
          Product
        </Link>{" "}
        / {eyebrow}
      </div>
      <h1 className="mx-auto mt-4 max-w-[22ch] text-[clamp(2.4rem,5.4vw,4.1rem)] leading-[1.05] tracking-[-0.04em] [text-wrap:balance]">
        {title}
      </h1>
      <p className="mx-auto mt-[22px] max-w-[58ch] text-[1.08rem] leading-[1.6] text-text-muted">{lead}</p>
      <div className="mt-[30px] flex flex-wrap justify-center gap-3">
        <SignupButton className={BTN_PRIMARY} />
        {secondary && (
          <a href={secondary.href} className={BTN_GHOST}>
            {secondary.label}
          </a>
        )}
      </div>
      {tags.length > 0 && (
        <ul className="mx-auto mt-6 flex max-w-[760px] flex-wrap justify-center gap-2">
          {tags.map((t) => (
            <li
              key={t}
              className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-[0.78rem] text-text-muted"
            >
              <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${ACCENT[accent].bg}`} aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
