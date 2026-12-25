import Nav from "@/components/Nav";
import { FileIcon, HeadphonesIcon, LinkIcon, PencilIcon } from "@/components/Icons";
import FeatureHero from "@/components/product/FeatureHero";
import AppWindowDemo from "@/components/product/AppWindowDemo";
import FeatureSplit from "@/components/product/FeatureSplit";
import UseCaseGrid from "@/components/product/UseCaseGrid";
import StepsRow from "@/components/product/StepsRow";
import SpecTable from "@/components/product/SpecTable";
import RelatedFeatures from "@/components/product/RelatedFeatures";
import FeatureCTA from "@/components/product/FeatureCTA";
import TapWordDemo from "@/components/product/demos/TapWordDemo";
import MeaningSwitch from "@/components/product/demos/MeaningSwitch";
import { getDict, dutchSpace } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

const USE_ICONS = [HeadphonesIcon, LinkIcon, FileIcon, PencilIcon];
const USE_TILES = ["teal", "blue", "coral", "yellow"] as const;

/** Shared by app/(en)/product/tap-a-word and its /zh twin. */
export default function TapAWordPage({ locale }: { locale: Locale }) {
  const t = getDict(locale).product.tapAWord;
  return (
    <main className="flex flex-1 flex-col">
      <Nav />
      <div className="mx-auto w-full max-w-[1180px] px-6 lg:px-12">
        <FeatureHero
          locale={locale}
          eyebrow={t.eyebrow}
          title={t.title}
          lead={t.lead}
          secondary={{ href: "#demo", label: t.secondary }}
          tags={t.tags}
        />

        <AppWindowDemo id="demo" label={t.demoLabel}>
          <TapWordDemo locale={locale} />
        </AppWindowDemo>

        <FeatureSplit title={t.switchTitle} text={t.switchText}>
          <MeaningSwitch locale={locale} />
        </FeatureSplit>

        <UseCaseGrid
          title={t.useTitle}
          sub={t.useSub}
          items={t.useCases.map((c, i) => ({ ...c, icon: USE_ICONS[i], tile: USE_TILES[i] }))}
        />

        <StepsRow title={t.stepsTitle} steps={t.steps} />

        <SpecTable
          title={t.specTitle}
          rows={locale === "en" || locale === "zh-CN" ? t.specRows : [...t.specRows, t.ownLanguageRow]}
          soonLabel={getDict(locale).common.soon}
          spaceBeforeSoon={dutchSpace(locale)}
        />

        <RelatedFeatures slugs={["words-and-review", "notes-and-import", "stories-and-reads"]} locale={locale} />

        <FeatureCTA locale={locale} title={t.ctaTitle} sub={t.ctaSub} />
      </div>
    </main>
  );
}
