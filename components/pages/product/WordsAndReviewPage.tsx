import Nav from "@/components/Nav";
import FeatureHero from "@/components/product/FeatureHero";
import FeatureSplit from "@/components/product/FeatureSplit";
import RelatedFeatures from "@/components/product/RelatedFeatures";
import FeatureCTA from "@/components/product/FeatureCTA";
import AppWindowDemo from "@/components/product/AppWindowDemo";
import ReturnTimeline from "@/components/product/ReturnTimeline";
import WeekChart from "@/components/product/WeekChart";
import ReviewSession from "@/components/product/demos/ReviewSession";
import WordListPanel from "@/components/product/demos/WordListPanel";
import { getDict } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

/** Shared by app/(en)/product/words-and-review and its /zh twin. */
export default function WordsAndReviewPage({ locale }: { locale: Locale }) {
  const t = getDict(locale).product.wordsAndReview;
  return (
    <main className="flex flex-1 flex-col">
      <Nav />
      <div className="mx-auto w-full max-w-[1180px] px-6 lg:px-12">
        <FeatureHero
          locale={locale}
          accent="coral"
          eyebrow={t.eyebrow}
          title={t.title}
          lead={t.lead}
          secondary={{ href: "#demo", label: t.secondary }}
          tags={t.tags}
        />

        <AppWindowDemo id="demo" label={t.demoLabel}>
          <ReviewSession locale={locale} />
        </AppWindowDemo>

        <ReturnTimeline title={t.timelineTitle} points={t.timelinePoints} sub={t.timelineSub} />

        <FeatureSplit reverse title={t.listTitle} text={t.listText}>
          <WordListPanel locale={locale} />
        </FeatureSplit>

        <WeekChart title={t.chartTitle} days={[4, 6, 5, 3, 7, 5, 2]} streak={6} locale={locale} />

        <RelatedFeatures slugs={["tap-a-word", "flashcards", "notes-and-import"]} locale={locale} />

        <FeatureCTA locale={locale} title={t.ctaTitle} sub={t.ctaSub} />
      </div>
    </main>
  );
}
