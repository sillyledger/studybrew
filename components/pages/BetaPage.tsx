import localFont from "next/font/local";
import Nav from "@/components/Nav";
import CopyCode from "@/components/beta/CopyCode";
import { APP_LOGIN_URL, APP_WELCOME_URL, BETA_CODE } from "@/lib/site";
import { getDict, segmentSpace, type Dict } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

// DM Mono 500, served from this site (lib/fonts): no request to Google, so the
// page works in mainland China. Only this page loads it. Latin and latin-ext are
// two calls, as for DM Sans: see lib/fonts.ts (keep the name "dmMonoLatin").
const dmMonoLatin = localFont({
  src: "../../lib/fonts/dm-mono-latin-500-normal.woff2",
  weight: "500",
  style: "normal",
  display: "swap",
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});
const dmMono = localFont({
  src: "../../lib/fonts/dm-mono-latin-ext-500-normal.woff2",
  weight: "500",
  style: "normal",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  fallback: ["dmMonoLatin", "'DM Mono Fallback'"],
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF",
    },
  ],
});

/* ---------- Small app-like illustrations (HTML, no images) ---------- */

const GOLD_BORDER = "border-yellow/45";

/** A small app "screen": the frame every step illustration sits in. */
function Screen({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`relative h-[168px] select-none overflow-hidden rounded-[14px] border border-line-strong bg-background ${className}`}
    >
      {children}
    </div>
  );
}

type BetaLabels = Dict["pictureLabels"]["beta"];

function Bar({ w, className = "bg-panel-hover" }: { w: string; className?: string }) {
  return <span className={`block h-[6px] rounded-full ${className}`} style={{ width: w }} />;
}

function SignUpIllustration({ email, cta }: { email: string; cta: string }) {
  return (
    <Screen className="flex items-center justify-center p-4">
      <div className="w-full max-w-[200px] rounded-[12px] border border-line bg-panel-2 p-3.5">
        <div className="mb-3 flex items-center gap-1.5">
          <span className="h-3.5 w-3.5 rounded-[4px] bg-teal/80" />
          <span className="text-[0.66rem] font-bold leading-none text-text-primary">Study Brew</span>
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="flex h-[22px] items-center rounded-[6px] border border-line-strong px-2">
            <span className="text-[0.56rem] leading-none text-text-muted-2">{email}</span>
          </div>
          <div className="flex h-[22px] items-center gap-[3px] rounded-[6px] border border-line-strong px-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i} className="h-[4px] w-[4px] rounded-full bg-text-muted-2" />
            ))}
          </div>
          <div className="mt-1 flex h-[24px] items-center justify-center rounded-[6px] bg-teal text-[0.6rem] font-semibold leading-none text-teal-ink">
            {cta}
          </div>
        </div>
      </div>
    </Screen>
  );
}

function SettingsIllustration({ text }: { text: BetaLabels }) {
  return (
    <Screen className="flex">
      {/* Sidebar */}
      <div className="flex w-[49%] flex-col gap-2 border-r border-line bg-panel-2 p-2">
        <div className="flex items-center gap-1.5 px-1 pb-1">
          <span className="h-3 w-3 rounded-[4px] bg-teal/80" />
          <Bar w="44px" className="bg-line-strong" />
        </div>
        <div className="flex flex-col gap-2 px-1">
          <Bar w="70%" />
          <Bar w="55%" />
          <Bar w="62%" />
        </div>
        {/* Account row, highlighted */}
        <div className="mt-auto flex items-center gap-1 rounded-[7px] bg-teal-tint p-1 ring-1 ring-teal/50">
          <span className="grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-teal text-[0.5rem] font-bold leading-none text-teal-ink">
            A
          </span>
          <span className="min-w-0 truncate text-[0.56rem] font-semibold leading-[1.2] text-text-primary">{text.settings}</span>
        </div>
      </div>
      {/* Settings panel with tabs */}
      <div className="flex min-w-0 flex-1 flex-col gap-2.5 p-2.5">
        <span className="text-[0.66rem] font-bold leading-none text-text-primary">{text.settings}</span>
        <div className="flex gap-1.5 border-b border-line text-[0.56rem] leading-none">
          <span className="pb-1.5 text-text-muted-2">{text.account}</span>
          <span className="-mb-px border-b-2 border-teal pb-1.5 font-semibold text-teal">{text.plan}</span>
        </div>
        <div className="flex flex-col gap-2">
          <Bar w="80%" />
          <Bar w="60%" />
          <Bar w="70%" />
        </div>
      </div>
    </Screen>
  );
}

function RedeemIllustration({ code, text }: { code: string; text: BetaLabels }) {
  return (
    <Screen className="flex flex-col justify-center gap-2.5 p-4">
      <div className="flex items-center justify-between">
        <span className="text-[0.66rem] font-bold leading-none text-text-primary">{text.plan}</span>
        <span
          className={`rounded-full border ${GOLD_BORDER} px-[6px] py-[3px] text-[0.52rem] font-semibold uppercase leading-none tracking-[0.06em] text-yellow`}
        >
          Plus
        </span>
      </div>
      <span className="text-[0.6rem] leading-none text-text-muted">{text.haveCode}</span>
      <div className="flex gap-1.5">
        <div className="flex h-[26px] min-w-0 flex-1 items-center rounded-[6px] border border-teal/60 bg-panel-2 px-2">
          <span className={`${dmMono.className} truncate text-[0.6rem] leading-none tracking-[0.04em] text-text-primary`}>
            {code}
          </span>
          <span className="ml-[2px] h-[11px] w-px shrink-0 bg-teal" />
        </div>
        <div className="flex h-[26px] shrink-0 items-center rounded-[6px] bg-teal px-2.5 text-[0.6rem] font-semibold leading-none text-teal-ink">
          {text.redeem}
        </div>
      </div>
      <Bar w="58%" />
    </Screen>
  );
}

/* ---------- Page ---------- */

export default function BetaPage({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  const t = dict.beta;
  const labels = dict.pictureLabels.beta;

  const steps = [
    { title: t.step1, art: <SignUpIllustration email={dict.waitlist.placeholder} cta={dict.common.signUpFree} /> },
    { title: t.step2, art: <SettingsIllustration text={labels} /> },
    { title: t.step3, art: <RedeemIllustration code={BETA_CODE} text={labels} /> },
  ];

  return (
    <main className="flex flex-1 flex-col">
      <Nav />

      <div className="mx-auto flex w-full max-w-[1040px] flex-col items-center px-4 pb-20 pt-10 text-center sm:px-6 md:px-14 md:pb-24 md:pt-16">
        {/* Intro */}
        <span
          className={`inline-flex items-center gap-2.5 rounded-full border ${GOLD_BORDER} px-4 py-2 text-[15px] font-semibold leading-none text-yellow`}
        >
          <span aria-hidden="true" className="h-[7px] w-[7px] shrink-0 rounded-full bg-yellow" />
          {t.badge}
        </span>
        <h1 className="mt-7 max-w-[16ch] text-[clamp(2.4rem,7vw,4.4rem)] font-bold leading-[1] tracking-[-0.035em] [text-wrap:balance]">
          {t.h1}
        </h1>
        <p className="mt-5 max-w-[46ch] text-[1.05rem] leading-[1.6] text-text-muted [text-wrap:balance]">
          {t.lead}
        </p>

        {/* Code */}
        <div className="mt-9 flex w-full max-w-[520px] flex-col items-center gap-4 rounded-[18px] border border-teal/45 bg-gradient-to-b from-teal/[0.08] to-transparent p-5 sm:flex-row sm:justify-between sm:p-6 sm:text-left">
          <div className="min-w-0">
            <span className="block text-[0.74rem] font-medium text-text-muted-2">{t.codeLabel}</span>
            <span
              className={`${dmMono.className} mt-1.5 block whitespace-nowrap text-[clamp(1.5rem,6.5vw,2rem)] leading-none tracking-[0.06em] text-text-primary`}
            >
              {BETA_CODE}
            </span>
          </div>
          <CopyCode
            code={BETA_CODE}
            text={{ copy: t.copy, copied: t.copied, copyAria: t.copyAria, copiedAria: t.copiedAria }}
            className="w-full shrink-0 sm:w-auto"
          />
        </div>

        {/* Steps */}
        <section aria-labelledby="beta-steps" className="mt-16 w-full md:mt-20">
          <h2 id="beta-steps" className="text-[clamp(1.5rem,3vw,2rem)] font-bold leading-[1.1]">
            {t.stepsHeading}
          </h2>
          <ol className="mx-auto mt-7 grid max-w-[440px] grid-cols-1 gap-4 text-left lg:max-w-none lg:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="flex flex-col gap-4 rounded-[18px] border border-line bg-panel-2 p-4 md:p-5">
                {s.art}
                <div className="flex items-center gap-3">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-teal-tint text-[0.8rem] font-bold text-teal">
                    {i + 1}
                  </span>
                  <h3 className="text-[1rem] font-bold leading-snug">{s.title}</h3>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Call to action */}
        <div className="mt-14 flex w-full flex-col items-center md:mt-16">
          <a
            href={APP_WELCOME_URL}
            className="inline-flex w-full max-w-[320px] items-center justify-center rounded-[12px] bg-teal px-8 py-4 text-[1.02rem] font-semibold text-teal-ink transition-opacity hover:opacity-90"
          >
            {t.cta}
          </a>
          <p className="mt-4 text-[0.88rem] text-text-muted">
            {t.haveAccount}
            {segmentSpace(locale)}
            <a href={APP_LOGIN_URL} className="font-semibold text-text-primary underline-offset-2 hover:underline">
              {t.login}
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}
