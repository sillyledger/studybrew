import Link from "@/components/SiteLink";
import { SignupButton } from "@/components/FinalCta";
import { BTN_GHOST, BTN_PRIMARY } from "./styles";
import { getDict, localizeHref, type Locale } from "@/lib/i18n";

export type FeatureCTAProps = {
  title: string;
  sub: string;
  /** Second button next to Sign up free. */
  secondary?: { href: string; label: string };
  /** Language of the page's fixed text (default English). */
  locale?: Locale;
};

/** Centred closing section: headline, one line, Sign up free and a second button. */
export default function FeatureCTA({ title, sub, secondary, locale = "en" }: FeatureCTAProps) {
  const t = getDict(locale);
  const second = secondary ?? { href: localizeHref(locale, "/pricing"), label: t.common.seePricing };
  return (
    <section className="pb-24 pt-28 text-center max-sm:pb-16 max-sm:pt-20 md:pb-[130px] md:pt-[150px]">
      <h2 className="text-[clamp(2.2rem,4.6vw,3.4rem)] tracking-[-0.04em] max-sm:text-[1.85rem] max-sm:leading-[1.1] [text-wrap:balance]">
        {title}
      </h2>
      <p className="mx-auto mt-3.5 text-[1rem] text-text-muted max-sm:mt-2.5">{sub}</p>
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
    </section>
  );
}
