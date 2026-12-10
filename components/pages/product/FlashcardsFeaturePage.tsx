import Nav from "@/components/Nav";
import FeatureHero from "@/components/product/FeatureHero";
import FeatureSplit from "@/components/product/FeatureSplit";
import RelatedFeatures from "@/components/product/RelatedFeatures";
import FeatureCTA from "@/components/product/FeatureCTA";
import SpecTable from "@/components/product/SpecTable";
import PracticeCallout from "@/components/product/PracticeCallout";
import DeckShelf from "@/components/product/demos/DeckShelf";
import DeckMovePanel from "@/components/product/demos/DeckMovePanel";
import SheetPreview from "@/components/product/demos/SheetPreview";
import { getDict, localizeHref } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

/** Shared by app/(en)/product/flashcards and its /zh twin. */
export default function FlashcardsFeaturePage({ locale }: { locale: Locale }) {
  const t = getDict(locale).product.flashcards;
  return (
    <main className="flex flex-1 flex-col">
      <Nav />
      <div className="mx-auto w-full max-w-[1180px] px-6 lg:px-12">
        <FeatureHero
          locale={locale}
          accent="yellow"
          eyebrow={t.eyebrow}
          title={t.title}
          lead={t.lead}
          secondary={{ href: localizeHref(locale, "/flashcards"), label: t.secondary }}
          tags={t.tags}
        />

        <DeckShelf id="decks" locale={locale} />

        <FeatureSplit title={t.moveTitle} text={t.moveText}>
          <DeckMovePanel locale={locale} />
        </FeatureSplit>

        <PracticeCallout
          title={t.calloutTitle}
          text={t.calloutText}
          button={{ href: localizeHref(locale, "/flashcards"), label: t.calloutButton }}
        />

        <FeatureSplit reverse title={t.exportTitle} text={t.exportText}>
          <SheetPreview locale={locale} />
        </FeatureSplit>

        <SpecTable title={t.specTitle} headers={t.specHeaders} rows={t.specRows} />

        <RelatedFeatures slugs={["words-and-review", "tap-a-word", "stories-and-reads"]} locale={locale} />

        <FeatureCTA locale={locale} title={t.ctaTitle} sub={t.ctaSub} />
      </div>
    </main>
  );
}
