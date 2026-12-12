import Link from "next/link";
import { headers } from "next/headers";
import Nav from "@/components/Nav";
import WaitlistForm from "@/components/WaitlistForm";
import PricePeriod from "@/components/PricePeriod";
import { CheckIcon } from "@/components/Icons";
import { SIGNUPS_OPEN, APP_WELCOME_URL, APP_UPGRADE_URL } from "@/lib/site";
import { FREE_WORD_LIMIT, pricingForCountry } from "@/lib/pricing";
import { fmt, getDict, type Locale } from "@/lib/i18n";
import { breaks } from "@/lib/i18n/render";
import { dutchSpace } from "@/lib/i18n/helpers";

// The pricing page body, shared by /pricing (English) and /zh/pricing (Chinese).
// Prices depend on the visitor's country, so the route files render per request
// (never cached across countries).

type Feature = { text: string; note?: string };
type Cell = { text: string; note?: string };

/* ---------- Small building blocks ---------- */

const BTN =
  "inline-flex items-center justify-center rounded-[9px] font-semibold transition-opacity hover:opacity-90";

function SignupButton({
  openLabel,
  closedLabel,
  className,
}: {
  openLabel: string;
  closedLabel: string;
  className: string;
}) {
  if (SIGNUPS_OPEN) {
    return (
      <a href={APP_WELCOME_URL} className={className}>
        {openLabel}
      </a>
    );
  }
  return (
    <Link href="/roadmap" className={className}>
      {closedLabel}
    </Link>
  );
}

function FeatureList({
  features,
  tone = "teal",
  className = "mt-6 border-t border-line pt-6",
}: {
  features: Feature[];
  tone?: "teal" | "blue";
  className?: string;
}) {
  return (
    <ul className={`flex flex-col gap-3 ${className}`}>
      {features.map((f) => (
        <li key={f.text} className="flex gap-3 text-[0.93rem] leading-[1.45] text-text-primary">
          <span
            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md ${
              tone === "blue" ? "bg-blue/15 text-blue" : "bg-teal/15 text-teal"
            }`}
          >
            <CheckIcon className="h-3.5 w-3.5" />
          </span>
          <span>
            {f.text}
            {f.note && <span className="whitespace-nowrap text-text-muted-2"> {f.note}</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}

function PlanName({ name, accent = false }: { name: string; accent?: boolean }) {
  return (
    <h2
      className={`text-[0.74rem] font-semibold uppercase tracking-[0.1em] ${
        accent ? "text-teal" : "text-text-muted-2"
      }`}
    >
      {name}
    </h2>
  );
}

function CellText({ cell, space }: { cell: Cell; space?: string }) {
  return (
    <>
      {cell.text}
      {space}
      {cell.note && (
        <span className="mt-0.5 block text-[0.76rem] font-normal text-text-muted-2">
          {cell.note}
        </span>
      )}
    </>
  );
}

/* ---------- Page ---------- */

export default async function PricingPage({ locale }: { locale: Locale }) {
  const price = pricingForCountry((await headers()).get("x-vercel-ip-country"));
  const t = getDict(locale);
  const p = t.pricing;
  const limit = String(FREE_WORD_LIMIT);
  /** Fill {limit} in the dictionary's text. */
  const fill = <T extends Feature | Cell>(x: T): T => ({ ...x, text: fmt(x.text, { limit }) });
  const closedLabel = t.common.signupsOpenSoon;

  return (
    <main className="flex flex-1 flex-col">
      <Nav />

      <div className="mx-auto w-full max-w-[1180px] px-6 md:px-14">
        {/* Hero */}
        <section className="pb-9 pt-10 md:pb-11 md:pt-16">
          <div className="mb-5 flex items-center gap-2.5 text-[0.8rem] font-medium text-teal">
            <span className="h-px w-5 shrink-0 bg-teal-dim" />
            <span>{p.eyebrow}</span>
          </div>
          <h1 className="text-[clamp(3rem,8vw,5.4rem)] font-bold leading-[0.95] tracking-[-0.035em]">
            {breaks(p.heroTitle, { soft: false })}
          </h1>
          <p className="mt-6 max-w-[52ch] text-[1.05rem] leading-[1.65] text-text-muted">
            {p.heroLead}
          </p>
        </section>

        {/* Plans */}
        <section aria-label={p.plansAria} className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* Free */}
          <div className="flex flex-col rounded-[18px] border border-line bg-panel-2 p-6 md:p-8">
            <PlanName name={p.free.name} />
            <p className="mt-3 text-[0.95rem] leading-[1.5] text-text-muted">
              {p.free.tagline}
            </p>
            <div className="mt-6 flex min-h-[4.2rem] items-baseline">
              <span className="whitespace-nowrap text-[2.6rem] font-bold sm:text-[3.4rem] lg:text-[2.6rem] xl:text-[2.8rem] leading-none tracking-[-0.04em]">
                {price.symbol}
                {price.free}
                <PricePeriod period={p.free.period} />
              </span>
            </div>
            <p className="mt-1.5 min-h-[1.2rem] text-[0.78rem] text-text-muted-2" aria-hidden="true">
              &nbsp;
            </p>
            <SignupButton
              openLabel={p.free.cta}
              closedLabel={closedLabel}
              className={`${BTN} mt-6 w-full border border-line-strong px-4 py-3 text-[0.9rem] text-text-primary hover:bg-panel-hover hover:opacity-100`}
            />
            <FeatureList features={p.free.features.map(fill)} />
          </div>

          {/* Plus */}
          <div className="flex flex-col rounded-[18px] border border-teal/55 bg-panel-2 bg-gradient-to-b from-teal/[0.07] to-transparent to-55% p-6 md:p-8">
            <div className="flex items-center justify-between gap-4">
              <PlanName name={p.plus.name} accent />
              <span className="rounded-full border border-teal/30 bg-teal/10 px-2.5 py-0.5 text-[0.72rem] font-semibold text-teal">
                {p.plus.badge}
              </span>
            </div>
            <p className="mt-3 text-[0.95rem] leading-[1.5] text-text-muted">
              {p.plus.tagline}
            </p>
            <div className="mt-6 flex min-h-[4.2rem] items-baseline">
              <span className="whitespace-nowrap text-[2.6rem] font-bold sm:text-[3.4rem] lg:text-[2.6rem] xl:text-[2.8rem] leading-none tracking-[-0.04em]">
                {price.symbol}
                {price.plusYearly}
                <PricePeriod period={p.plus.period} />
              </span>
            </div>
            <p className="mt-1.5 min-h-[1.2rem] text-[0.78rem] text-text-muted-2">
              {fmt(p.plus.billed, { price: `${price.symbol}${price.plusMonthly}` })}
            </p>
            <a
              href={APP_UPGRADE_URL}
              className={`${BTN} mt-6 w-full border border-teal bg-teal px-4 py-3 text-[0.9rem] text-teal-ink`}
            >
              {p.plus.cta}
            </a>
            <FeatureList features={p.plus.features.map(fill)} />
          </div>

          {/* Tutor */}
          <div className="flex flex-col rounded-[18px] border border-dashed border-line-strong bg-panel-2 p-6 md:p-8">
            <div className="flex items-center justify-between gap-4">
              <PlanName name={p.tutor.name} />
              <span className="rounded-full border border-blue/30 bg-blue/10 px-2.5 py-0.5 text-[0.72rem] font-semibold text-blue">
                {p.tutor.badge}
              </span>
            </div>
            <p className="mt-3 text-[0.95rem] leading-[1.5] text-text-muted">
              {p.tutor.tagline}
            </p>
            <div className="mt-6 flex min-h-[4.2rem] items-baseline">
              <span className="text-[2rem] font-bold leading-none tracking-[-0.03em] text-text-muted">
                {p.tutor.headline}
              </span>
            </div>
            <p className="mt-1.5 min-h-[1.2rem] text-[0.78rem] text-text-muted-2">
              {p.tutor.sub}
            </p>
            <WaitlistForm
              list="tutor"
              tone="light"
              submitLabel={p.tutor.join}
              text={locale === "en" ? undefined : t.waitlist}
              locale={locale}
              note={null}
              className="mt-6 w-full"
            />
            <FeatureList features={p.tutor.features} tone="blue" className="mt-6" />
          </div>
        </section>

        <p className="mt-4 text-[0.8rem] text-text-muted-2">{fmt(p.pricesIn, { code: price.code })}</p>

        {/* Comparison */}
        <section aria-labelledby="pricing-compare" className="pt-16 md:pt-20">
          <h2
            id="pricing-compare"
            className="text-[clamp(1.8rem,3.4vw,2.5rem)] font-bold leading-[1.05]"
          >
            {p.compare.title}
          </h2>
          <div className="mt-7 overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-left text-[0.92rem]">
              <thead>
                <tr className="border-b border-line text-[0.74rem] font-semibold uppercase tracking-[0.08em]">
                  <th className="px-3 py-4" aria-label={p.compare.featureAria} />
                  <th className="px-3 py-4 font-semibold text-text-muted-2">{p.compare.free}</th>
                  <th className="px-3 py-4 font-semibold text-teal">{p.compare.plus}</th>
                </tr>
              </thead>
              <tbody>
                {p.compare.rows.map((row) => (
                  <tr key={row.label.text} className="border-b border-line">
                    <th scope="row" className="px-3 py-4 font-normal text-text-muted">
                      <CellText cell={row.label} space={dutchSpace(locale)} />
                    </th>
                    <td className="px-3 py-4 text-text-muted">
                      <CellText cell={fill(row.free)} space={dutchSpace(locale)} />
                    </td>
                    <td className="px-3 py-4 font-medium text-text-primary">
                      <CellText cell={fill(row.plus)} space={dutchSpace(locale)} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Good to know */}
        <section aria-labelledby="pricing-faq" className="pt-16 md:pt-20">
          <h2 id="pricing-faq" className="text-[clamp(1.8rem,3.4vw,2.5rem)] font-bold leading-[1.05]">
            {p.faq.title}
          </h2>
          <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2">
            {p.faq.items.map(({ q, a }) => (
              <div key={q} className="rounded-2xl border border-line bg-panel-2 p-6">
                <h3 className="text-[1.05rem] font-bold leading-snug">{q}</h3>
                <p className="mt-2 text-[0.92rem] leading-[1.6] text-text-muted">{a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Closing */}
        <section className="pb-20 pt-16 md:pb-24 md:pt-20">
          <div className="flex flex-col gap-6 rounded-[22px] border border-teal/40 bg-gradient-to-r from-teal/[0.08] to-blue/[0.08] p-7 md:flex-row md:items-center md:justify-between md:gap-10 md:p-10">
            <div>
              <h2 className="text-[clamp(1.7rem,3vw,2.2rem)] font-bold leading-[1.05]">
                {p.closing.title}
              </h2>
              <p className="mt-2.5 max-w-[48ch] text-[0.98rem] leading-[1.6] text-text-muted">
                {p.closing.sub}
              </p>
            </div>
            <SignupButton
              openLabel={p.closing.cta}
              closedLabel={closedLabel}
              className={`${BTN} shrink-0 self-start bg-text-primary px-5 py-3 text-[0.9rem] text-background md:self-auto`}
            />
          </div>
        </section>
      </div>
    </main>
  );
}
