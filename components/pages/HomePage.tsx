import Link from "@/components/SiteLink";
import { headers } from "next/headers";
import Nav from "@/components/Nav";
import Cup from "@/components/Cup";
import NoteDemo from "@/components/home/NoteDemo";
import NotebookTools from "@/components/home/NotebookTools";
import WaitlistForm from "@/components/WaitlistForm";
import FinalCta, { CTA_PAIR, DemoButton } from "@/components/FinalCta";
import PlanPrice from "@/components/PlanPrice";
import { CheckIcon } from "@/components/Icons";
import { APP_UPGRADE_URL, APP_WELCOME_URL, SIGNUPS_OPEN } from "@/lib/site";
import { money, pricingForCountry } from "@/lib/pricing";
import { fmt, getDict, localizeHref, segmentSpace, type Dict, type Locale } from "@/lib/i18n";
import { breaks } from "@/lib/i18n/render";

// The home page body, shared by / (English) and /zh (Chinese). The route files
// (app/(en)/page.tsx, app/(zh)/zh/page.tsx) only set the metadata and call this.
// The Plus price depends on the visitor's country (same as /pricing), so the
// route files render per request.

/* ---------- Shared styles ---------- */

const BTN_LG =
  "inline-flex items-center justify-center gap-2 rounded-[12px] border px-[26px] py-3.5 text-[0.92rem] font-semibold transition-[opacity,background-color]";
const BTN_PRIMARY = `${BTN_LG} border-teal bg-teal text-teal-ink hover:opacity-90`;
const BTN_GHOST = `${BTN_LG} border-line-strong text-text-primary hover:bg-panel-hover`;

const CARD = "flex flex-col rounded-[18px] border border-line bg-panel-2 p-[22px]";
const VIS =
  "overflow-hidden rounded-[12px] border border-line bg-background p-3.5 text-[0.74rem]";
// The preview grows with its content, so nothing in it is cut off. mt-auto keeps
// the four previews level when one title or text needs an extra line.
const STEP_VIS = `${VIS} mt-auto min-h-[212px]`;
const STEP_LINK = `${STEP_VIS} block transition-colors hover:border-line-strong`;
const MORE =
  "mt-7 inline-block text-[0.84rem] font-semibold text-teal underline-offset-4 hover:underline";

/** Sign-up button: "Sign up free" once sign-ups open, otherwise the roadmap. */
function SignupButton({ className, label, closedLabel }: {
  className: string;
  label: string;
  closedLabel: string;
}) {
  return SIGNUPS_OPEN ? (
    <a href={APP_WELCOME_URL} className={className}>
      {label}
    </a>
  ) : (
    <Link href="/roadmap" className={className}>
      {closedLabel}
    </Link>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-[clamp(2rem,4vw,2.9rem)] leading-[1.08] tracking-[-0.035em] [text-wrap:balance]">
      {children}
    </h2>
  );
}

/** Title on the left, lead on the right (stacked on small screens). */
function SectionHead({ title, lead }: {
  title: React.ReactNode;
  lead?: string;
}) {
  return (
    <div className="mb-[46px] grid items-end gap-4 md:grid-cols-2 md:gap-12">
      <div>
        <SectionTitle>{title}</SectionTitle>
      </div>
      {lead && <p className="max-w-[56ch] text-[1rem] leading-[1.65] text-text-muted">{lead}</p>}
    </div>
  );
}

/* ---------- How it works ---------- */

function Step({ num, title, body, children }: {
  num: string;
  title: string;
  body: string;
  children: React.ReactNode;
}) {
  return (
    <li className={`${CARD} min-w-0`}>
      <span className="text-[0.7rem] font-bold text-text-muted-2">{num}</span>
      <h3 className="mt-2 text-[1.05rem]">{title}</h3>
      <p className="mb-5 mt-1.5 text-[0.8rem] leading-[1.55] text-text-muted">{body}</p>
      {children}
    </li>
  );
}

function Steps({ t }: { t: Dict["home"]["how"] }) {
  const [s1, s2, s3, s4] = t.steps;
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Step num="01" title={s1.title} body={s1.body}>
        <Link
          href="/help/notes-notebooks/import-into-a-note"
          aria-label={s1.aria}
          className={STEP_LINK}
        >
          <div aria-hidden="true">
            <div className="mb-3 flex gap-[5px] text-[0.62rem]">
              <span className="rounded-[7px] border border-teal bg-teal px-2 py-1 font-semibold text-teal-ink">{t.importTabs[0]}</span>
              <span className="rounded-[7px] border border-line-strong px-2 py-1">{t.importTabs[1]}</span>
              <span className="rounded-[7px] border border-line-strong px-2 py-1">{t.importTabs[2]}</span>
            </div>
            <div className="truncate rounded-lg border border-line-strong px-2.5 py-2 text-[0.66rem] text-text-muted">
              news-site.com/why-we-sleep
            </div>
            <div className="mt-2.5 flex justify-end">
              <span className="rounded-[7px] bg-teal px-2.5 py-[5px] text-[0.62rem] font-semibold text-teal-ink">
                {t.importButton}
              </span>
            </div>
          </div>
        </Link>
      </Step>

      <Step num="02" title={s2.title} body={s2.body}>
        <Link
          href="/help/words-review/tap-a-word-save-it"
          aria-label={s2.aria}
          className={STEP_LINK}
        >
          <div aria-hidden="true">
            One <span className="border-b-2 border-teal">theory</span> says the brain…
            <div className="mt-2.5 w-[84%] rounded-[10px] border border-line-strong bg-panel px-3 py-2.5">
              <b className="text-[0.82rem]">theory</b>
              <span className="ml-[5px] text-[0.64rem] text-blue">noun</span>
              <p className="mb-2 mt-1 text-[0.66rem] text-text-muted">an idea that explains something</p>
              <span className="inline-block rounded-md bg-teal px-[9px] py-1 text-[0.6rem] font-semibold text-teal-ink">
                {t.saveWord}
              </span>
            </div>
          </div>
        </Link>
      </Step>

      <Step num="03" title={s3.title} body={s3.body}>
        <div className={`${STEP_VIS} flex items-center gap-3.5`}>
          <Cup id="home-step-cup" fraction={0.55} ariaLabel={t.cupAria} className="w-[76px] shrink-0" />
          <div>
            <div className="text-[1.6rem] font-bold leading-tight">12</div>
            <div className="text-[0.7rem] text-text-muted">{t.cupCaption}</div>
            <div className="text-[0.7rem] font-bold text-teal">Espresso</div>
          </div>
        </div>
      </Step>

      <Step num="04" title={s4.title} body={s4.body}>
        <Link
          href="/help/words-review/how-reviewing-works"
          aria-label={s4.aria}
          className={STEP_LINK}
        >
          <div aria-hidden="true">
            <div className="mt-1 -rotate-[1.5deg] rounded-md bg-cream px-3.5 py-3 text-cream-ink">
              <div className="truncate text-[0.54rem] font-semibold uppercase tracking-[0.1em] text-cream-muted">
                {fmt(t.savedFrom, { note: "Why we sleep" })}
              </div>
              <div className="mt-0.5 text-[1.2rem] font-bold">theory</div>
              <div className="mt-0.5 text-[0.66rem]">an idea that explains something</div>
            </div>
            <div className="mt-3 flex gap-1.5 text-center text-[0.62rem] font-semibold">
              <span className="flex-auto whitespace-nowrap rounded-[7px] border-[1.5px] px-1 border-coral py-[5px]">{t.again}</span>
              <span className="flex-auto whitespace-nowrap rounded-[7px] border-[1.5px] px-1 border-teal bg-teal py-[5px] text-teal-ink">{t.good}</span>
              <span className="flex-auto whitespace-nowrap rounded-[7px] border-[1.5px] px-1 border-blue py-[5px]">{t.easy}</span>
            </div>
          </div>
        </Link>
      </Step>
    </ol>
  );
}

/* ---------- Page ---------- */

function PlanList({ items, tone = "teal" }: { items: string[]; tone?: "teal" | "blue" }) {
  return (
    <ul className="mb-6 mt-[18px] flex flex-col gap-[9px] text-[0.84rem]">
      {items.map((t) => (
        <li key={t} className="flex gap-2.5">
          <CheckIcon className={`mt-[3px] h-4 w-4 shrink-0 ${tone === "blue" ? "text-blue" : "text-teal"}`} />
          {t}
        </li>
      ))}
    </ul>
  );
}

const SECTION = "pt-24 md:pt-[140px]";

export default async function HomePage({ locale }: { locale: Locale }) {
  const price = pricingForCountry((await headers()).get("x-vercel-ip-country"), locale);
  const t = getDict(locale);
  const h = t.home;
  const signup = { label: t.common.signUpFree, closedLabel: t.common.seeRoadmap };
  // English keeps a space between the two halves of a sentence; Chinese does not.
  const gap = segmentSpace(locale);
  const demoHref = localizeHref(locale, "/demo");

  return (
    <main className="flex flex-1 flex-col">
      <Nav />

      <div className="mx-auto w-full max-w-[1180px] px-6 lg:px-12">
        {/* Hero */}
        <section className="pt-14 text-center md:pt-[92px]">
          <h1 className="text-[clamp(2.6rem,5.6vw,4.3rem)] leading-[1.04] tracking-[-0.04em] [text-wrap:balance]">
            {breaks(h.heroTitle, { soft: true, space: Boolean(segmentSpace(locale)) })}
          </h1>
          <p className="mx-auto mt-[22px] max-w-[60ch] text-[1.08rem] leading-[1.6] text-text-muted">
            {h.heroLead}
            {gap}
            <span className="border-b-2 border-teal pb-px text-text-primary">
              {h.heroLeadUnderlined}
            </span>
          </p>
          <div className={`mt-5 md:mt-[30px] ${CTA_PAIR}`}>
            <SignupButton className={`${BTN_PRIMARY} max-md:w-full`} {...signup} />
            <DemoButton href={demoHref} label={t.common.tryDemo} className="max-md:w-full" />
          </div>
          <ul className="mx-auto mt-3 md:mt-5 flex w-fit max-w-[720px] lg:max-w-none flex-col items-start gap-y-2 text-left text-[0.8rem] text-text-muted sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-5">
            {/* Phones: the second point ("Works on your phone…") is hidden so
                the stacked buttons don't make the hero taller. */}
            {h.heroPoints.map((p, i) => (
              <li key={p} className={`flex items-center gap-1.5 ${i === 1 ? "max-md:hidden" : ""}`}>
                <CheckIcon className="h-3.5 w-3.5 shrink-0 text-teal" />
                {p}
              </li>
            ))}
          </ul>
          {!SIGNUPS_OPEN && (
            <p className="mt-4 text-[0.84rem] text-text-muted-2">{h.openingSoon}</p>
          )}

          <div className="relative mt-8 md:mt-[76px]">
            <NoteDemo text={h.noteDemo} />
          </div>
        </section>

        {/* How it works */}
        <section id="how" aria-label={h.how.eyebrow} className={`${SECTION} scroll-mt-24`}>
          <SectionHead
            title={breaks(h.how.title, { soft: true, space: Boolean(segmentSpace(locale)) })}
            lead={h.how.lead}
          />
          <Steps t={h.how} />
        </section>

        {/* Toolkit */}
        <section aria-label={h.toolkit.aria} className={SECTION}>
          <SectionTitle>{h.toolkit.title}</SectionTitle>
          <div className="mt-10 md:mt-[46px]">
            <NotebookTools text={h.notebookTools} />
          </div>
        </section>

        {/* What Study Brew leaves out */}
        <section aria-label={h.leavesOut.aria} className={SECTION}>
          <SectionTitle>{breaks(h.leavesOut.title, { soft: true, space: Boolean(segmentSpace(locale)) })}</SectionTitle>
          <div className="mt-10 grid border-t border-line md:grid-cols-3">
            {h.leavesOut.items.map((x) => (
              <div key={x.title} className="pr-[30px] pt-[30px]">
                <h3 className="text-[1.15rem]">{x.title}</h3>
                <p className="mt-2 max-w-[34ch] text-[0.86rem] leading-[1.6] text-text-muted">{x.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section aria-label={h.pricing.aria} className={SECTION}>
          <SectionHead
            title={h.pricing.title}
          />
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="flex flex-col rounded-[20px] border border-line bg-panel-2 p-6 sm:p-7">
              <div className="text-[0.72rem] font-semibold uppercase tracking-[0.14em]">{h.pricing.free.name}</div>
              <div className="mt-2.5">
                <PlanPrice amount={money(price, "free")} period={h.pricing.free.period} className="text-[1.9rem] tracking-[-0.03em]" />
              </div>
              <PlanList items={h.pricing.free.features} />
              <SignupButton
                className={`${BTN_GHOST} mt-auto w-full !px-2 text-center`}
                label={t.common.signUpFree}
                closedLabel={t.common.signupsOpenSoon}
              />
            </div>
            <div className="flex flex-col rounded-[20px] border border-teal-dim bg-panel-2 p-6 sm:p-7">
              <div className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-teal">{h.pricing.plus.name}</div>
              <div className="mt-2.5">
                <PlanPrice amount={money(price, "plusYearly")} period={h.pricing.plus.period} className="text-[1.9rem] tracking-[-0.03em]" />
              </div>
              <PlanList items={h.pricing.plus.features} />
              <a href={APP_UPGRADE_URL} className={`${BTN_PRIMARY} mt-auto w-full !px-2 text-center`}>
                {h.pricing.plus.cta}
              </a>
            </div>
            <div className="flex flex-col rounded-[20px] border border-dashed border-line-strong bg-panel-2 p-6 sm:p-7">
              <div className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-text-muted-2">{h.pricing.tutor.name}</div>
              <div className="mt-2.5 text-[1.9rem] font-bold tracking-[-0.03em]">
                <span className="inline-block rounded-full border border-blue/30 bg-blue/10 px-3 py-1 align-middle text-[0.8rem] font-semibold leading-none tracking-normal text-blue">
                  {t.pricing.tutor.badge}
                </span>
              </div>
              {/* Same badge, intro and list as the tutor card on /pricing. */}
              <p className="mt-3 text-[0.84rem] leading-[1.5] text-text-muted">{t.pricing.tutor.tagline}</p>
              <PlanList items={t.pricing.tutor.features.slice(0, 3).map((f) => f.text)} tone="blue" />
              <WaitlistForm
                list="tutor"
                tone="light"
                stacked
                submitLabel={h.pricing.tutor.join}
                text={locale === "en" ? undefined : t.waitlist}
                locale={locale}
                note={null}
                className="mt-auto w-full"
              />
            </div>
          </div>
          <Link href={localizeHref(locale, "/pricing")} className={MORE}>
            {h.pricing.comparePlans}
          </Link>
        </section>

        <FinalCta
          title={h.finalCta.title}
          sub={h.finalCta.sub}
          signupLabel={t.common.signUpFree}
          closedLabel={t.common.seeRoadmap}
          demo={{ href: demoHref, label: t.common.tryDemo }}
        />
      </div>
    </main>
  );
}
