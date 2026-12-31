import Link from "@/components/SiteLink";
import { headers } from "next/headers";
import Nav from "@/components/Nav";
import AudienceHero from "@/components/audience/AudienceHero";
import MakerQuote from "@/components/audience/MakerQuote";
import AppMerge from "@/components/audience/AppMerge";
import BenefitGrid from "@/components/audience/BenefitGrid";
import CompareTable from "@/components/audience/CompareTable";
import AudienceFAQ from "@/components/audience/AudienceFAQ";
import OtherAudiences from "@/components/audience/OtherAudiences";
import FeatureCTA from "@/components/product/FeatureCTA";
import WaitlistForm from "@/components/WaitlistForm";
import AppWindowDemo from "@/components/product/AppWindowDemo";
import KidsPlayer from "@/components/audience/visuals/KidsPlayer";
import StudyPipeline from "@/components/audience/visuals/StudyPipeline";
import TutorBoard from "@/components/audience/visuals/TutorBoard";
import { BookIcon, CardsIcon, HeadphonesIcon, PencilIcon } from "@/components/Icons";
import { SignupButton } from "@/components/FinalCta";
import { BTN_GHOST, BTN_PRIMARY, H2, LEAD, SECTION } from "@/components/product/styles";
import { fillPrices, hasLocalPrice, pricingForCountry } from "@/lib/pricing";
import { storyValleyCast } from "@/lib/story-valley";
import { getDict, localizeHref } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import type { Accent } from "@/components/product/accent";

type AudienceSlug = "learners" | "parents" | "students" | "tutors";

const BENEFIT_COLORS: Record<AudienceSlug, Accent[]> = {
  learners: ["teal", "coral", "blue", "yellow", "teal", "coral"],
  parents: ["yellow", "yellow", "yellow", "yellow", "yellow", "yellow"],
  students: ["blue", "blue", "blue", "blue", "blue", "blue"],
  tutors: ["teal", "teal", "teal", "teal"],
};

const COMPARE_ACCENT: Record<AudienceSlug, Accent> = {
  learners: "teal",
  parents: "yellow",
  students: "blue",
  tutors: "teal",
};

const HERO_ACCENT: Partial<Record<AudienceSlug, Accent>> = {
  parents: "yellow",
  students: "blue",
};

const QUOTE_ACCENT: Partial<Record<AudienceSlug, Accent>> = {
  parents: "yellow",
  students: "blue",
};

/** Shared by all four audience pages; each route supplies only locale and slug. */
export default async function AudiencePage({ locale, slug }: { locale: Locale; slug: AudienceSlug }) {
  const dict = getDict(locale);
  const text = dict.audiencePages[slug];
  // Only pages that name a price read the visitor's country; the others stay static.
  const t = hasLocalPrice(text)
    ? fillPrices(text, pricingForCountry((await headers()).get("x-vercel-ip-country"), locale))
    : text;
  const p: any = t;
  const signupLabels = locale === "en" ? {} : {
    label: dict.common.signUpFree,
    closedLabel: dict.common.seeRoadmap,
  };
  const roadmapHref = localizeHref(locale, "/roadmap");
  const byline = locale === "en" ? undefined : dict.audience.makerByline;
  const faq = p.faq.map((item: any) =>
    item.link ? { ...item, link: { ...item.link, href: localizeHref(locale, item.link.href) } } : item
  );
  let heroChildren: React.ReactNode;
  let heroActions: React.ReactNode | undefined;
  let heroAccent: Accent | undefined;
  let secondary: { href: string; label: string } | undefined;

  if (slug === "learners") {
    heroChildren = (
      <AppMerge
        apps={[
          { icon: <BookIcon className="h-[18px] w-[18px]" />, name: p.apps[0].name, line: p.apps[0].line },
          { icon: <PencilIcon className="h-[18px] w-[18px]" />, name: p.apps[1].name, line: p.apps[1].line },
          { icon: <CardsIcon className="h-[18px] w-[18px]" />, name: p.apps[2].name, line: p.apps[2].line },
          { icon: <HeadphonesIcon className="h-[18px] w-[18px]" />, name: p.apps[3].name, line: p.apps[3].line },
        ]}
        rows={p.rows.map((r: { text: string; tag: string }, i: number) => ({ dot: (["teal", "blue", "coral", "yellow"] as Accent[])[i], text: r.text, tag: r.tag }))}
        labels={{ apps: p.mergeApps, merged: p.mergeNotebook }}
      />
    );
  } else if (slug === "parents") {
    heroAccent = "yellow";
    heroActions = (
      <div className="mt-[30px] flex flex-wrap justify-center gap-3">
        <Link href={localizeHref(locale, "/stories/story-valley")} className={BTN_PRIMARY}>
          {p.listen}
        </Link>
        <SignupButton className={BTN_GHOST} {...signupLabels} roadmapHref={roadmapHref} />
      </div>
    );
    heroChildren = (
      <KidsPlayer
        title={p.player.title}
        meta={p.player.meta}
        chips={p.player.chips}
        labels={{ play: dict.product.demo.player.ariaPlay, pause: dict.product.demo.player.ariaPause, progress: dict.product.demo.player.ariaPosition }}
        cast={storyValleyCast.map((c) => ({ slug: c.slug, name: c.name }))}
      />
    );
  } else if (slug === "students") {
    heroAccent = "blue";
    heroChildren = <StudyPipeline text={dict.pictureLabels.student} />;
    secondary = { href: localizeHref(locale, p.secondary.href), label: p.secondary.label };
  } else {
    heroActions = (
      <WaitlistForm
        list="tutor"
        submitLabel={p.joinWaitlist}
        note={null}
        inputId="tutor-email-hero"
        className="mx-auto mt-8 w-full max-w-[440px] text-left"
        text={dict.waitlist}
        locale={locale}
      />
    );
  }

  return (
    <main className="flex flex-1 flex-col">
      <Nav />
      <div className="mx-auto w-full max-w-[1180px] px-6 lg:px-12">
        <AudienceHero
          eyebrow={t.eyebrow}
          title={t.title}
          lead={t.lead}
          accent={heroAccent}
          status={slug === "tutors" ? p.statusLabel : undefined}
          actions={heroActions}
          secondary={secondary}
          locale={locale}
        >
          {heroChildren}
        </AudienceHero>

        {slug === "tutors" && (
          <AppWindowDemo
            label={p.previewLabel}
            note={<span className="text-[0.76rem] font-semibold text-yellow">{p.previewNote}</span>}
          >
            <TutorBoard locale={locale} />
          </AppWindowDemo>
        )}

        <MakerQuote
          accent={QUOTE_ACCENT[slug]}
          quote={t.quote}
          title={t.quoteTitle}
          points={t.points}
          byline={byline}
        />

        <BenefitGrid
          title={t.benefitsTitle}
          label={"benefitsLabel" in t ? p.benefitsLabel : undefined}
          items={t.benefits.map((b, i) => ({ ...b, color: BENEFIT_COLORS[slug][i] }))}
        />

        <CompareTable
          accent={COMPARE_ACCENT[slug]}
          title={t.compareTitle}
          headers={t.compareHeaders}
          rows={t.compareRows}
        />

        <AudienceFAQ title={t.faqTitle} items={faq} />

        <OtherAudiences current={slug} locale={locale} />

        {slug === "tutors" && (
          <section className={`${SECTION} text-center`}>
            <h2 className={H2}>{p.bottomTitle}</h2>
            <p className={`${LEAD} mx-auto mt-4`}>{p.bottomText}</p>
            <WaitlistForm
              list="tutor"
              submitLabel={p.joinWaitlist}
              note={null}
              inputId="tutor-email-bottom"
              className="mx-auto mt-7 w-full max-w-[440px] text-left"
              text={dict.waitlist}
              locale={locale}
            />
          </section>
        )}

        <FeatureCTA title={t.ctaTitle} sub={t.ctaSub} locale={locale} />
      </div>
    </main>
  );
}
