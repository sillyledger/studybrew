import Nav from "@/components/Nav";
import FeatureHero from "@/components/product/FeatureHero";
import FeatureSplit from "@/components/product/FeatureSplit";
import RelatedFeatures from "@/components/product/RelatedFeatures";
import FeatureCTA from "@/components/product/FeatureCTA";
import AppWindowDemo from "@/components/product/AppWindowDemo";
import SpecTable from "@/components/product/SpecTable";
import NotebookShelf from "@/components/product/NotebookShelf";
import ImportSwitcher from "@/components/product/demos/ImportSwitcher";
import PdfToolsPanel from "@/components/product/demos/PdfToolsPanel";
import { getDict } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

const TAB_COLORS = ["bg-blue", "bg-coral", "bg-yellow"];

/** Shared by app/(en)/product/notes-and-import and its /zh twin. */
export default function NotesAndImportPage({ locale }: { locale: Locale }) {
  const t = getDict(locale).product.notesAndImport;
  return (
    <main className="flex flex-1 flex-col">
      <Nav />
      <div className="mx-auto w-full max-w-[1180px] px-6 lg:px-12">
        <FeatureHero
          locale={locale}
          accent="blue"
          eyebrow={t.eyebrow}
          title={t.title}
          lead={t.lead}
          secondary={{ href: "#demo", label: t.secondary }}
          tags={t.tags}
        />

        <AppWindowDemo id="demo" label={t.demoLabel}>
          <ImportSwitcher locale={locale} />
        </AppWindowDemo>

        <FeatureSplit title={t.pdfTitle} text={t.pdfText}>
          <PdfToolsPanel locale={locale} />
        </FeatureSplit>

        <NotebookShelf
          locale={locale}
          title={t.shelfTitle}
          sub={t.shelfSub}
          search={{ query: t.shelfSearchQuery, results: t.shelfSearchResults }}
          notebooks={t.shelfNotebooks.map((n, i) => ({ ...n, tab: TAB_COLORS[i] }))}
        />

        <SpecTable title={t.specTitle} headers={t.specHeaders} rows={t.specRows} note={t.specNote} />

        <RelatedFeatures slugs={["tap-a-word", "words-and-review", "stories-and-reads"]} locale={locale} />

        <FeatureCTA locale={locale} title={t.ctaTitle} sub={t.ctaSub} />
      </div>
    </main>
  );
}
