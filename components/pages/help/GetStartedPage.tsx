import { Fragment } from "react";
import HelpArticle from "@/components/help/HelpArticle";
import HelpTip from "@/components/help/HelpTip";
import Rich from "@/components/help/Rich";
import { APP_WELCOME_URL } from "@/lib/site";
import { getDict } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

const TOPIC = "getting-started";
const ARTICLE = "get-started-in-5-minutes";

const P = "my-4 text-[0.92rem] leading-[1.75] text-white/80";
const H2 = "mb-3 mt-11 text-[1.3rem] font-bold tracking-[-0.03em]";
const B = "font-bold text-text-primary";
const LINK = "border-b border-teal-dim pb-px font-medium text-teal";

const STEPS_EN: { title: React.ReactNode; body: React.ReactNode }[] = [
  {
    title: "Press Start.",
    body: (
      <>
        Go to{" "}
        <a href={APP_WELCOME_URL} className={LINK}>
          app.studybrew.co
        </a>{" "}
        and press <b className={B}>Start</b>. No email or password yet.
      </>
    ),
  },
  {
    title: "Pick a topic.",
    body: (
      <>
        Choose what you want to read about, like Travel, Food or Health. You get a short, easy story. Not sure? Tap{" "}
        <b className={B}>Surprise me</b>.
      </>
    ),
  },
  {
    title: "Tap a word.",
    body: "Tap any word you don't know. Its meaning shows right under it.",
  },
  {
    title: "Save it.",
    body: (
      <>
        Tap <b className={B}>Save word</b>. Save as many as you like, then tap <b className={B}>Next</b>.
      </>
    ),
  },
  {
    title: "Meet your first word.",
    body: "You see your first word card, with its meaning and an example.",
  },
];

const SIPS_EN = [
  { when: "Tomorrow", sip: "1st sip" },
  { when: "In 3 days", sip: "2nd sip" },
  { when: "In a week", sip: "3rd sip" },
];

function FlowPreview({ labels, caption, where }: { labels: string[]; caption: string; where: string }) {
  return (
    <div className="my-8 rounded-[16px] border border-line bg-panel p-4">
      <div className="mb-3 flex items-center justify-between text-[0.64rem] font-bold uppercase tracking-[0.12em]">
        <span className="text-text-muted-2">{caption}</span>
        <span className="text-teal">{where}</span>
      </div>
      <div className="rounded-[14px] border border-line-strong bg-panel-2 px-3 py-4">
        <ol className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2.5">
          {labels.map((label, i) => (
            <Fragment key={label}>
              {i > 0 && (
                <li aria-hidden="true" className="text-[0.8rem] text-text-muted-2">
                  →
                </li>
              )}
              <li className="flex items-center gap-2 rounded-lg border border-line-strong bg-panel px-2.5 py-1.5 text-[0.74rem] font-semibold text-text-primary">
                <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-teal-tint text-[0.62rem] font-bold text-teal">
                  {i + 1}
                </span>
                {label}
              </li>
            </Fragment>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default function GetStartedPage({ locale }: { locale: Locale }) {
  const t = getDict(locale).help.articles["get-started-in-5-minutes"] as unknown as {
    intro: string;
    previewLabel: string;
    previewWhere: string;
    flow: string[];
    stepsHeading: string;
    steps: { title: string; body: string }[];
    start: string;
    surprise: string;
    save: string;
    next: string;
    backHeading: string;
    backBody: string;
    sips: { when: string; sip: string }[];
    cupBody: string;
    today: string;
    keepHeading: string;
    keepBody: string;
    keep: string;
    tipEmail: string;
    noteDevice: string;
  };
  const chrome = getDict(locale).help.chrome;
  const en = locale === "en";

  const steps = en
    ? STEPS_EN
    : t.steps.map((step) => ({
        title: step.title,
        body: (
          <Rich
            text={step.body}
            vars={{
              app: (
                <a href={APP_WELCOME_URL} className={LINK}>
                  app.studybrew.co
                </a>
              ),
              start: <b className={B}>{t.start}</b>,
              surprise: <b className={B}>{t.surprise}</b>,
              save: <b className={B}>{t.save}</b>,
              next: <b className={B}>{t.next}</b>,
            }}
          />
        ),
      }));
  const sips = en ? SIPS_EN : t.sips;

  return (
    <HelpArticle locale={locale} topic={TOPIC} article={ARTICLE}>
      <p className={P}>{t.intro}</p>

      <FlowPreview
        labels={t.flow}
        caption={t.previewLabel}
        where={t.previewWhere}
      />

      <h2 className={H2}>{t.stepsHeading}</h2>
      <ol className="my-5 flex flex-col gap-4">
        {steps.map((step, i) => (
          <li key={i} className="flex gap-3.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-teal-tint text-[0.78rem] font-bold text-teal">
              {i + 1}
            </span>
            <p className="pt-0.5 text-[0.92rem] leading-[1.75] text-white/80">
              <b className={B}>{step.title}</b> {step.body}
            </p>
          </li>
        ))}
      </ol>

      <h2 className={H2}>{t.backHeading}</h2>
      <p className={P}>{t.backBody}</p>
      <div className="my-5 grid grid-cols-1 gap-3 min-[420px]:grid-cols-3">
        {sips.map((s) => (
          <div key={s.when} className="rounded-[12px] border border-line bg-panel-2 px-3 py-3.5 text-center">
            <div className="text-[0.76rem] text-text-muted">{s.when}</div>
            <div className="mt-1 text-[0.9rem] font-semibold text-teal">{s.sip}</div>
          </div>
        ))}
      </div>
      <p className={P}>
        {en ? (
          <>
            The cup on <b className={B}>Today</b> shows how many words are waiting.
          </>
        ) : (
          <Rich text={t.cupBody} vars={{ today: <b className={B}>{t.today}</b> }} />
        )}
      </p>

      <h2 className={H2}>{t.keepHeading}</h2>
      <p className={P}>
        {en ? (
          <>
            Tap <b className={B}>Keep my words</b> and type your email. Then tap the link in the email from Study Brew.
            Your words move to your account, so you can use them on any phone or computer.
          </>
        ) : (
          <Rich text={t.keepBody} vars={{ keep: <b className={B}>{t.keep}</b> }} />
        )}
      </p>

      <HelpTip variant="tip" label={chrome.tipLabel}>
        {t.tipEmail}
      </HelpTip>
      <HelpTip variant="note" label={chrome.noteLabel}>
        {t.noteDevice}
      </HelpTip>
    </HelpArticle>
  );
}
