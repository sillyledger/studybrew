import Nav from "@/components/Nav";
import FeatureHero from "@/components/product/FeatureHero";
import FeatureSplit from "@/components/product/FeatureSplit";
import RelatedFeatures from "@/components/product/RelatedFeatures";
import FeatureCTA from "@/components/product/FeatureCTA";
import AppWindowDemo from "@/components/product/AppWindowDemo";
import Section from "@/components/product/Section";
import ShowShelf from "@/components/product/ShowShelf";
import StoryPlayerDemo from "@/components/product/demos/StoryPlayerDemo";
import ReadSwitch from "@/components/product/demos/ReadSwitch";
import QuizCard from "@/components/product/demos/QuizCard";
import { STORY_SHOWS } from "@/lib/stories-list";
import { getDict, localizeHref } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

const SHOW_META = [
  { href: "/stories?show=study-brew", avatar: "/characters/anna.svg", color: STORY_SHOWS["study-brew"].color },
  { href: "/stories?show=story-brew", avatar: "/characters/luna.svg", color: STORY_SHOWS["story-brew"].color },
  { href: "/stories/story-valley", avatar: "/characters/sara.svg", color: STORY_SHOWS["story-valley"].color },
];

/** Shared by app/(en)/product/stories-and-reads and its /zh twin. */
export default function StoriesAndReadsPage({ locale }: { locale: Locale }) {
  const t = getDict(locale).product.storiesAndReads;
  return (
    <main className="flex flex-1 flex-col">
      <Nav />
      <div className="mx-auto w-full max-w-[1180px] px-6 lg:px-12">
        <FeatureHero
          locale={locale}
          eyebrow={t.eyebrow}
          title={t.title}
          lead={t.lead}
          secondary={{ href: localizeHref(locale, "/stories"), label: t.secondary }}
          tags={t.tags}
        />

        <AppWindowDemo label={t.demoLabel}>
          <StoryPlayerDemo locale={locale} />
        </AppWindowDemo>

        <ShowShelf
          title={t.shelfTitle}
          shows={t.shelfShows.map((s, i) => ({
            ...s,
            href: localizeHref(locale, SHOW_META[i].href),
            avatar: SHOW_META[i].avatar,
            color: SHOW_META[i].color,
            listenPrefix: locale === "en" ? undefined : t.shelfListenPrefix,
            listenSuffix: locale === "en" ? undefined : t.shelfListenSuffix,
          }))}
        />

        <FeatureSplit reverse title={t.readsTitle} text={t.readsText}>
          <ReadSwitch locale={locale} />
        </FeatureSplit>

        <Section title={t.quizTitle} center>
          <QuizCard locale={locale} />
        </Section>

        <RelatedFeatures slugs={["tap-a-word", "words-and-review", "notes-and-import"]} locale={locale} />

        <FeatureCTA locale={locale} title={t.ctaTitle} sub={t.ctaSub} />
      </div>
    </main>
  );
}
