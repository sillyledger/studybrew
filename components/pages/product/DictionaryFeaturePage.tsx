import Nav from "@/components/Nav";
import FeatureHero from "@/components/product/FeatureHero";
import AppWindowDemo from "@/components/product/AppWindowDemo";
import FeatureSplit from "@/components/product/FeatureSplit";
import Section from "@/components/product/Section";
import StepsRow from "@/components/product/StepsRow";
import SpecTable from "@/components/product/SpecTable";
import RelatedFeatures from "@/components/product/RelatedFeatures";
import FeatureCTA from "@/components/product/FeatureCTA";
import MeaningPickDemo from "@/components/product/demos/MeaningPickDemo";
import MeaningOrder from "@/components/product/demos/MeaningOrder";
import SimpleAdvancedCards from "@/components/product/demos/SimpleAdvancedCards";
import { getDict } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

/** Shared by app/(en)/product/dictionary and its /zh twin. */
export default function DictionaryFeaturePage({ locale }: { locale: Locale }) {
  const t = getDict(locale).product.dictionary;
  const dict = getDict(locale);
  return (
    <main className="flex flex-1 flex-col">
      <Nav />
      <div className="mx-auto w-full max-w-[1180px] px-6 lg:px-12">
        <FeatureHero
          locale={locale}
          accent="purple"
          eyebrow={t.eyebrow}
          title={t.title}
          lead={t.lead}
          secondary={{ href: "#demo", label: t.secondary }}
          tags={t.tags}
        />

        <AppWindowDemo
          id="demo"
          label={t.demoLabel}
          note={
            <span className="inline-flex rounded-full border border-purple/30 bg-purple/10 px-3 py-1 text-[0.74rem] font-semibold text-purple">
              {t.demoNote}
            </span>
          }
        >
          <MeaningPickDemo locale={locale} />
        </AppWindowDemo>

        <StepsRow title={t.stepsTitle} steps={t.steps} />

        <FeatureSplit title={t.orderTitle} text={t.orderText}>
          <MeaningOrder locale={locale} />
        </FeatureSplit>

        <Section title={t.simpleTitle} sub={t.simpleSub}>
          <SimpleAdvancedCards locale={locale} />
        </Section>

        <SpecTable
          title={t.specTitle}
          rows={t.specRows}
          soonLabel={dict.common.soon}
          note={
            <>
              {t.specNoteBefore}{" "}
              <a href="https://app.studybrew.co/credits" className="text-teal underline-offset-4 hover:underline">
                {t.specNoteLink}
              </a>
              .
            </>
          }
        />

        <RelatedFeatures title={t.relatedTitle} slugs={["tap-a-word", "words-and-review", "stories-and-reads"]} locale={locale} />

        <FeatureCTA locale={locale} title={t.ctaTitle} sub={t.ctaSub} />
      </div>
    </main>
  );
}
