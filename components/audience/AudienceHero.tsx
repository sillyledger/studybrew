import Link from "next/link";
import { SignupButton } from "@/components/FinalCta";
import { BTN_GHOST, BTN_PRIMARY } from "@/components/product/styles";

export type AudienceHeroProps = {
  /** Eyebrow after "WHO IT'S FOR /", e.g. "Learners worldwide". */
  eyebrow: string;
  title: string;
  lead: string;
  /** Second button next to Sign up free. Default: See pricing. */
  secondary?: { href: string; label: string };
  /** A visual under the hero text (e.g. AppMerge). */
  children?: React.ReactNode;
};

export default function AudienceHero({
  eyebrow,
  title,
  lead,
  secondary = { href: "/pricing", label: "See pricing" },
  children,
}: AudienceHeroProps) {
  return (
    <section className="pt-14 md:pt-[92px]">
      <div className="text-center">
        <div className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-teal">Who it&apos;s for / {eyebrow}</div>
        <h1 className="mx-auto mt-4 max-w-[20ch] text-[clamp(2.4rem,5.4vw,4.1rem)] leading-[1.05] tracking-[-0.04em] [text-wrap:balance]">
          {title}
        </h1>
        <p className="mx-auto mt-[22px] max-w-[58ch] text-[1.08rem] leading-[1.6] text-text-muted">{lead}</p>
        <div className="mt-[30px] flex flex-wrap justify-center gap-3">
          <SignupButton className={BTN_PRIMARY} />
          <Link href={secondary.href} className={BTN_GHOST}>
            {secondary.label}
          </Link>
        </div>
      </div>
      {children && <div className="pt-14 md:pt-20">{children}</div>}
    </section>
  );
}
