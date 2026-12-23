import Nav from "@/components/Nav";
import AudienceHero from "@/components/audience/AudienceHero";
import MakerQuote from "@/components/audience/MakerQuote";
import BenefitGrid from "@/components/audience/BenefitGrid";
import CompareTable from "@/components/audience/CompareTable";
import AudienceFAQ from "@/components/audience/AudienceFAQ";
import OtherAudiences from "@/components/audience/OtherAudiences";
import FeatureCTA from "@/components/product/FeatureCTA";
import ChinaCheck from "@/components/audience/visuals/ChinaCheck";
import { fillPrices, PRICING } from "@/lib/pricing";
import { getDict, localizeHref, type Locale } from "@/lib/i18n";

// The /for/mainland-china body, shared by the English page and /zh/for/mainland-china.
export default function MainlandChinaPage({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const c = fillPrices(t.china, PRICING.CNY);

  return (
    <main className="flex flex-1 flex-col">
      <Nav />
      <div className="mx-auto w-full max-w-[1180px] px-6 lg:px-12">
        <AudienceHero
          locale={locale}
          accent="coral"
          eyebrow={c.eyebrow}
          title={c.title}
          lead={c.lead}
          secondary={{ href: localizeHref(locale, "/pricing"), label: c.seePricing }}
        >
          <ChinaCheck title={c.check.title} rows={c.check.rows} footnote={c.check.footnote} labels={c.check} />
        </AudienceHero>

        <MakerQuote
          accent="coral"
          quote={c.quote.quote}
          byline={t.audience.makerByline}
          title={c.quote.title}
          points={c.quote.points}
        />

        <BenefitGrid
          title={c.benefits.title}
          items={c.benefits.items.map((b) => ({ ...b, color: "coral" as const }))}
        />

        <CompareTable
          accent="coral"
          title={c.compare.title}
          headers={{ usual: c.compare.usual, ours: c.compare.ours }}
          rows={c.compare.rows}
        />

        <AudienceFAQ title={c.faq.title} items={c.faq.items} />

        <OtherAudiences current="mainland-china" locale={locale} />

        <FeatureCTA locale={locale} title={c.cta.title} sub={c.cta.sub} />
      </div>
    </main>
  );
}
