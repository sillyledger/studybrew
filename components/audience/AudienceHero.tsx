import Link from "next/link";
import { SignupButton } from "@/components/FinalCta";
import { BTN_GHOST, BTN_PRIMARY } from "@/components/product/styles";
import { ACCENT, type Accent } from "@/components/product/accent";
import { SoonPill } from "@/components/MegaMenu";
import { fmt, getDict, localizeHref, dutchSpace, type Locale } from "@/lib/i18n";

export type AudienceHeroProps = {
  /** Eyebrow after "WHO IT'S FOR /", e.g. "Learners worldwide". */
  eyebrow: string;
  title: string;
  lead: string;
  /** Second button next to Sign up free. Default: See pricing. */
  secondary?: { href: string; label: string };
  /** A visual under the hero text (e.g. AppMerge). */
  children?: React.ReactNode;
  /** Colour of the eyebrow. Default teal. */
  accent?: Accent;
  /** Amber SOON pill after the eyebrow. */
  soon?: boolean;
  /** Replaces the two buttons (e.g. other buttons, or a waitlist form). */
  actions?: React.ReactNode;
  /** Language of the page's fixed text (default English). */
  locale?: Locale;
};

export default function AudienceHero({
  eyebrow,
  title,
  lead,
  secondary,
  children,
  accent = "teal",
  soon = false,
  actions,
  locale = "en",
}: AudienceHeroProps) {
  const t = getDict(locale);
  const second = secondary ?? { href: localizeHref(locale, "/pricing"), label: t.common.seePricing };
  return (
    <section className="pt-14 md:pt-[92px]">
      <div className="text-center">
        <div className={`flex items-center justify-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em] ${ACCENT[accent].text}`}>
          {fmt(t.audience.whoItsFor, { eyebrow })}
          {soon && dutchSpace(locale)}
          {soon && <SoonPill label={t.common.soon} />}
        </div>
        <h1 className="mx-auto mt-4 max-w-[20ch] text-[clamp(2.4rem,5.4vw,4.1rem)] leading-[1.05] tracking-[-0.04em] [text-wrap:balance]">
          {title}
        </h1>
        <p className="mx-auto mt-[22px] max-w-[58ch] text-[1.08rem] leading-[1.6] text-text-muted">{lead}</p>
        {actions ?? (
          <div className="mt-[30px] flex flex-wrap justify-center gap-3">
            <SignupButton
              className={BTN_PRIMARY}
              label={t.common.signUpFree}
              closedLabel={t.common.seeRoadmap}
              roadmapHref={localizeHref(locale, "/roadmap")}
            />
            <Link href={second.href} className={BTN_GHOST}>
              {second.label}
            </Link>
          </div>
        )}
      </div>
      {children && <div className="pt-14 md:pt-20">{children}</div>}
    </section>
  );
}
