import Link from "@/components/SiteLink";
import Nav from "@/components/Nav";
import Cup from "@/components/Cup";
import {
  STAGES,
  betaProgress,
  itemsForStage,
  type RoadmapItem,
  type Stage,
} from "@/lib/roadmap";
import { APP_WELCOME_URL } from "@/lib/site";
import { nlRoadmap } from "@/lib/roadmap-nl";
import { deRoadmap } from "@/lib/roadmap-de";
import { frRoadmap } from "@/lib/roadmap-fr";
import { koRoadmap } from "@/lib/roadmap-ko";
import { jaRoadmap } from "@/lib/roadmap-ja";
import { esRoadmap } from "@/lib/roadmap-es";
import { ptRoadmap } from "@/lib/roadmap-pt";
import { fmt, getDict } from "@/lib/i18n";
import { toTaiwanTraditional } from "@/lib/i18n/zh-hant";
import { localizeHref, type Locale } from "@/lib/i18n/config";

/* ---------- Small building blocks ---------- */

/**
 * Roadmap copy is stored in English with a Simplified twin. Traditional
 * converts that copy on read; Dutch, German, French, Korean, Japanese and Spanish use the translation of the
 * English source in lib/roadmap-nl.ts, roadmap-de.ts, roadmap-fr.ts, roadmap-ko.ts, roadmap-ja.ts, roadmap-es.ts and roadmap-pt.ts.
 */
function zhCopy(locale: Locale, simplified: string | undefined, english: string): string;
function zhCopy(locale: Locale, simplified: string | undefined, english: string | undefined): string | undefined;
function zhCopy(
  locale: Locale,
  simplified: string | undefined,
  english: string | undefined
): string | undefined {
  if (locale === "en") return english;
  if (locale === "nl") return english ? nlRoadmap(english) : english;
  if (locale === "de") return english ? deRoadmap(english) : english;
  if (locale === "fr") return english ? frRoadmap(english) : english;
  if (locale === "ko") return english ? koRoadmap(english) : english;
  if (locale === "ja") return english ? jaRoadmap(english) : english;
  if (locale === "es") return english ? esRoadmap(english) : english;
  if (locale === "pt-BR") return english ? ptRoadmap(english) : english;
  if (!simplified) return english;
  return locale === "zh-TW" ? toTaiwanTraditional(simplified) : simplified;
}

function descriptionCopy(locale: Locale, item: RoadmapItem) {
  if (locale === "zh-TW" && item.twDescription) return item.twDescription;
  return zhCopy(locale, item.zhDescription, item.description);
}

function ItemTitle({ item, locale }: { item: RoadmapItem; locale: Locale }) {
  const title =
    locale === "zh-TW" && item.twTitle ? item.twTitle : zhCopy(locale, item.zhTitle, item.title);
  if (!item.href || item.linkLabel) return <>{title}</>;
  return (
    <Link
      href={localizeHref(locale, item.href)}
      className="underline decoration-teal-dim underline-offset-4 transition-colors hover:text-teal"
    >
      {title}
    </Link>
  );
}

function ItemLink({ item, locale }: { item: RoadmapItem; locale: Locale }) {
  if (!item.href || !item.linkLabel) return null;
  return (
    <Link
      href={localizeHref(locale, item.href)}
      className="mt-3 inline-block text-[0.9rem] font-semibold text-blue underline-offset-4 hover:underline"
    >
      {zhCopy(locale, item.zhLinkLabel, item.linkLabel)}
    </Link>
  );
}

function StageDot({ stage, className = "" }: { stage: Stage; className?: string }) {
  const styles: Record<Stage, string> = {
    served: "bg-teal",
    brewing:
      "bg-blue shadow-[0_0_0_4px_rgba(124,172,221,0.16),0_0_14px_rgba(124,172,221,0.55)]",
    next: "border-2 border-coral",
    someday: "border-[1.5px] border-dashed border-text-muted-2",
  };
  return (
    <span
      aria-hidden="true"
      className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full ${styles[stage]} ${className}`}
    />
  );
}

const PILL_STYLES: Record<Stage, string> = {
  brewing: "border border-blue/30 bg-blue/10 text-blue",
  next: "border border-coral/30 bg-coral/10 text-coral",
  served: "border border-teal/30 bg-teal/10 text-teal",
  someday: "border border-dashed border-line-strong text-text-muted",
};

function ItemMeta({ item, locale, buildLog }: { item: RoadmapItem; locale: Locale; buildLog: string }) {
  const date = zhCopy(locale, item.zhDate, item.date);
  if (!date && !item.buildLogUrl) return null;
  return (
    <div className="flex shrink-0 items-center gap-3 text-[0.8rem] font-medium md:flex-col md:items-end md:gap-1.5 md:text-right">
      {date && <span className="whitespace-nowrap text-text-muted-2">{date}</span>}
      {item.buildLogUrl && (
        <a
          href={item.buildLogUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="whitespace-nowrap text-text-muted transition-colors hover:text-text-primary"
        >
          {buildLog}
        </a>
      )}
    </div>
  );
}

/* ---------- Hero cup ---------- */

function BetaCup({ locale }: { locale: Locale }) {
  const { done, total, fraction } = betaProgress();
  const labels = getDict(locale).roadmap;
  return (
    <figure className="mx-auto flex w-full max-w-[340px] flex-col items-center">
      <Cup
        id="roadmap-cup"
        fraction={fraction}
        value={`${done}/${total}`}
        label={labels.cupLabel}
        ariaLabel={fmt(labels.cupAria, { done, total })}
      />
      <figcaption className="mt-3 text-[0.86rem] font-medium text-text-muted">
        {locale === "en" ? (
          <>
            {done} of {total} beta milestones done
          </>
        ) : (
          <>{fmt(labels.cupCaption, { done, total })}</>
        )}
      </figcaption>
    </figure>
  );
}

/* ---------- Stage lists ---------- */

function BrewingList({ items, locale }: { items: RoadmapItem[]; locale: Locale }) {
  const t = getDict(locale).roadmap;
  return (
    <ul className="flex flex-col gap-3.5">
      {items.map((item) => (
        <li
          key={item.title}
          className={`flex gap-4 rounded-2xl border p-5 md:p-6 ${
            item.featured
              ? "border-blue/55 bg-gradient-to-b from-blue/[0.07] to-transparent"
              : "border-line bg-panel"
          }`}
        >
          <StageDot stage="brewing" className="mt-[0.5rem]" />
          <div className="flex min-w-0 flex-1 flex-col gap-3 md:flex-row md:gap-6">
            <div className="min-w-0 flex-1">
              <h3 className={`${item.featured ? "text-[1.35rem]" : "text-[1.15rem]"} font-bold leading-snug`}>
                <ItemTitle item={item} locale={locale} />
              </h3>
              <p className="mt-1.5 text-[0.95rem] leading-[1.6] text-text-muted">
                {descriptionCopy(locale, item)}
              </p>
              <ItemLink item={item} locale={locale} />
              {item.progress && (
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex gap-1" aria-hidden="true">
                    {Array.from({ length: item.progress.total }, (_, i) => (
                      <span
                        key={i}
                        className={`h-1.5 w-7 rounded-full ${
                          i < item.progress!.done ? "bg-blue" : "bg-line-strong"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[0.78rem] font-medium text-text-muted-2">
                    {fmt(t.steps, { done: item.progress.done, total: item.progress.total })}
                  </span>
                </div>
              )}
            </div>
            <ItemMeta item={item} locale={locale} buildLog={t.buildLog} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function PlainList({ items, stage, locale }: { items: RoadmapItem[]; stage: Stage; locale: Locale }) {
  return (
    <ul className="flex flex-col divide-y divide-line">
      {items.map((item) => (
        <li key={item.title} className="flex gap-4 py-5 first:pt-1 last:pb-1">
          <StageDot stage={stage} className="mt-[0.5rem]" />
          <div className="flex min-w-0 flex-1 flex-col gap-2 md:flex-row md:gap-6">
            <div className="min-w-0 flex-1">
              <h3 className="text-[1.1rem] font-bold leading-snug">
                <ItemTitle item={item} locale={locale} />
              </h3>
              <p className="mt-1 text-[0.95rem] leading-[1.6] text-text-muted">
                {descriptionCopy(locale, item)}
              </p>
              <ItemLink item={item} locale={locale} />
            </div>
            <ItemMeta item={item} locale={locale} buildLog={getDict(locale).roadmap.buildLog} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function SomedayList({ items, locale }: { items: RoadmapItem[]; locale: Locale }) {
  return (
    <ul className="flex flex-wrap gap-3">
      {items.map((item) => (
        <li
          key={item.title}
          className="flex-[1_1_220px] rounded-2xl border border-dashed border-line-strong p-5"
        >
          <h3 className="text-[1.05rem] font-bold leading-snug">
            <ItemTitle item={item} locale={locale} />
          </h3>
          <p className="mt-1 text-[0.9rem] leading-[1.55] text-text-muted">
            {descriptionCopy(locale, item)}
          </p>
          <ItemMeta item={item} locale={locale} buildLog={getDict(locale).roadmap.buildLog} />
        </li>
      ))}
    </ul>
  );
}

/* ---------- Page ---------- */

/** Shared by app/(en)/roadmap and app/(zh)/zh/roadmap. */
export default function RoadmapPage({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  const t = dict.roadmap;
  const countLabel = (n: number) => {
    if (locale === "en") return `${n} ${n === 1 ? "item" : "items"}`;
    if (locale === "nl") return `${n} ${n === 1 ? "onderdeel" : "onderdelen"}`;
    if (locale === "de") return `${n} ${n === 1 ? "Eintrag" : "Einträge"}`;
    if (locale === "fr") return `${n} ${n < 2 ? "élément" : "éléments"}`;
    if (locale === "es") return `${n} ${n === 1 ? "elemento" : "elementos"}`;
    if (locale === "pt-BR") return `${n} ${n === 1 ? "item" : "itens"}`;
    return fmt(t.count, { n });
  };

  return (
    <main className="flex flex-1 flex-col">
      <Nav />

      <div className="mx-auto w-full max-w-[1180px] px-6 md:px-14">
        {/* Hero */}
        <section className="grid items-center gap-12 pb-16 pt-14 md:grid-cols-[1.35fr_1fr] md:pb-20 md:pt-[92px]">
          <div>
            <h1 className="text-[clamp(3rem,8vw,5.4rem)] font-bold leading-[0.95] tracking-[-0.035em]">
              {t.title1}
              <br />
              {t.title2}
            </h1>
            <p className="mt-6 max-w-[46ch] text-[1.05rem] leading-[1.65] text-text-muted">
              {t.lead}
            </p>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[0.84rem] font-medium text-text-muted">
              {t.legend.map(([stage, label]) => (
                <li key={stage} className="flex items-center gap-2">
                  <StageDot stage={stage as Stage} />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <BetaCup locale={locale} />
        </section>

        {/* Stage sections */}
        {STAGES.map((s) => {
          const stage = s.stage;
          const tag = zhCopy(locale, s.zhTag, s.tag);
          const heading = zhCopy(locale, s.zhHeading, s.heading);
          const text = zhCopy(locale, s.zhText, s.text);
          const items = itemsForStage(stage);
          return (
            <section
              key={stage}
              aria-labelledby={`roadmap-${stage}`}
              className="grid gap-8 border-t border-line py-12 md:grid-cols-[minmax(0,300px)_minmax(0,1fr)] md:gap-14 md:py-16"
            >
              <div className="md:sticky md:top-24 md:self-start">
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 text-[0.78rem] font-medium ${PILL_STYLES[stage]}`}
                >
                  {tag}
                </span>
                <h2
                  id={`roadmap-${stage}`}
                  className="mt-4 text-[clamp(1.9rem,3vw,2.4rem)] font-bold leading-[1.05]"
                >
                  {heading}
                </h2>
                <p className="mt-3 max-w-[32ch] text-[0.95rem] leading-[1.6] text-text-muted">
                  {text}
                </p>
                <p className="mt-4 text-[0.8rem] font-medium text-text-muted-2">
                  {countLabel(items.length)}
                </p>
              </div>

              <div className="min-w-0">
                {stage === "brewing" && <BrewingList items={items} locale={locale} />}
                {(stage === "next" || stage === "served") && (
                  <PlainList items={items} stage={stage} locale={locale} />
                )}
                {stage === "someday" && <SomedayList items={items} locale={locale} />}
              </div>
            </section>
          );
        })}

        {/* Brew along with us */}
        <section className="pb-20 pt-4 md:pb-24">
          <div className="flex flex-col gap-6 rounded-[22px] border border-teal/40 bg-gradient-to-r from-teal/[0.08] to-blue/[0.08] p-7 md:flex-row md:items-center md:justify-between md:gap-10 md:p-10">
            <div>
              <h2 className="text-[clamp(1.7rem,3vw,2.2rem)] font-bold leading-[1.05]">
                {t.ctaTitle}
              </h2>
              <p className="mt-2.5 max-w-[48ch] text-[0.98rem] leading-[1.6] text-text-muted">
                {t.ctaText}
              </p>
            </div>
            <a
              href={APP_WELCOME_URL}
              className="inline-flex shrink-0 items-center justify-center self-start rounded-[9px] bg-text-primary px-5 py-3 text-[0.9rem] font-semibold text-background transition-opacity hover:opacity-90 md:self-auto"
            >
              {dict.common.signUpFree}
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
