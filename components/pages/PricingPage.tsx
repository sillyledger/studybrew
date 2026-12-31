import Link from "@/components/SiteLink";
import { headers } from "next/headers";
import Nav from "@/components/Nav";
import WaitlistForm from "@/components/WaitlistForm";
import PlanPrice from "@/components/PlanPrice";
import { CheckIcon } from "@/components/Icons";
import { SIGNUPS_OPEN, APP_WELCOME_URL, APP_UPGRADE_URL } from "@/lib/site";
import { FREE_WORD_LIMIT, money, pricingForCountry } from "@/lib/pricing";
import { fmt, getDict, type Locale } from "@/lib/i18n";
import { breaks } from "@/lib/i18n/render";
import { dutchSpace } from "@/lib/i18n/helpers";

// The pricing page body, shared by /pricing (English) and /zh/pricing (Chinese).
// Prices depend on the visitor's country, so the route files render per request
// (never cached across countries).

type Feature = { text: string; note?: string };
type Cell = { text: string; note?: string };

/* ---------- Small building blocks ---------- */

// From lg the three cards share the same five rows (name, tagline, price, small
// line, then button and features), so the parts line up whatever the text
// length. The features follow their own card's button: the Tutor form is taller.
const CARD = "flex flex-col rounded-[18px] border bg-panel-2 p-6 md:p-8 lg:row-span-5 lg:grid lg:grid-rows-subgrid lg:items-start lg:gap-y-0";
const CARD_HEAD = "flex min-h-[1.75rem] items-center justify-between gap-4";
const TAGLINE = "mt-2 text-[0.95rem] leading-[1.5] text-text-muted";
const SMALL_LINE = "mt-2 text-[0.78rem] text-text-muted-2";
const AMOUNT = "text-[2.8rem] leading-none tracking-[-0.04em]";

const BTN =
  "inline-flex items-center justify-center text-center rounded-[9px] font-semibold transition-opacity hover:opacity-90";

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

/** The note may wrap, but a number stays with its unit ("25 MB", "10 pages"). */
function keepUnits(note: string): string {
  return note.replace(/(\d) (?=\S)/g, "$1\u00a0");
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
            {f.text}{" "}
            {f.note && <span className="text-text-muted-2">{keepUnits(f.note)}</span>}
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
  const price = pricingForCountry((await headers()).get("x-vercel-ip-country"), locale);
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
        <section className="pb-9 pt-14 md:pb-11 md:pt-[92px]">
          <h1 className="text-[clamp(3rem,8vw,5.4rem)] font-bold leading-[0.95] tracking-[-0.035em]">
            {breaks(p.heroTitle, { soft: false })}
          </h1>
          <p className="mt-6 max-w-[52ch] text-[1.05rem] leading-[1.65] text-text-muted">
            {p.heroLead}
          </p>
        </section>

        {/* Plans */}
        <section aria-label={p.plansAria} className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:grid-rows-[repeat(5,auto)] lg:gap-y-0">
          {/* Free */}
          <div className={`${CARD} border-line`}>
            <div className={CARD_HEAD}>
              <PlanName name={p.free.name} />
            </div>
            <p className={TAGLINE}>
              {p.free.tagline}
            </p>
            <div className="mt-6">
              <PlanPrice amount={money(price, "free")} period={p.free.period} className={AMOUNT} />
            </div>
            <p className={SMALL_LINE}>{p.free.billed}</p>
            <div>
              <SignupButton
                openLabel={p.free.cta}
                closedLabel={closedLabel}
                className={`${BTN} mt-6 w-full border border-line-strong px-2 py-3 text-[0.9rem] text-text-primary hover:bg-panel-hover hover:opacity-100`}
              />
              <FeatureList features={p.free.features.map(fill)} />
            </div>
          </div>

          {/* Plus */}
          <div className={`${CARD} border-teal/55 bg-gradient-to-b from-teal/[0.07] to-transparent to-55%`}>
            <div className={CARD_HEAD}>
              <PlanName name={p.plus.name} accent />
              <span className="rounded-full border border-teal/30 bg-teal/10 px-2.5 py-0.5 text-[0.72rem] font-semibold text-teal">
                {p.plus.badge}
              </span>
            </div>
            <p className={TAGLINE}>
              {p.plus.tagline}
            </p>
            <div className="mt-6">
              <PlanPrice amount={money(price, "plusYearly")} period={p.plus.period} className={AMOUNT} />
            </div>
            <p className={SMALL_LINE}>
              {fmt(p.plus.billed, { price: money(price, "plusMonthly") })}
            </p>
            <div>
              <a
                href={APP_UPGRADE_URL}
                className={`${BTN} mt-6 w-full border border-teal bg-teal px-2 py-3 text-[0.9rem] text-teal-ink`}
              >
                {p.plus.cta}
              </a>
              <FeatureList features={p.plus.features.map(fill)} />
            </div>
          </div>

          {/* Tutor */}
          <div className={`${CARD} border-dashed border-line-strong`}>
            <div className={CARD_HEAD}>
              <PlanName name={p.tutor.name} />
              <span className="rounded-full border border-blue/30 bg-blue/10 px-2.5 py-0.5 text-[0.72rem] font-semibold text-blue">
                {p.tutor.badge}
              </span>
            </div>
            <p className={TAGLINE}>
              {p.tutor.tagline}
            </p>
            {/* No price yet: the waitlist line takes the price and small-line rows. */}
            <p className="mt-6 text-[1.05rem] font-semibold leading-[1.45] text-text-muted lg:row-span-2">
              {p.tutor.sub}
            </p>
            <div>
              <WaitlistForm
                list="tutor"
                tone="light"
                stacked
                submitLabel={p.tutor.join}
                text={locale === "en" ? undefined : t.waitlist}
                locale={locale}
                note={null}
                className="mt-6 w-full"
              />
              <FeatureList features={p.tutor.features} tone="blue" className="mt-6" />
            </div>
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
