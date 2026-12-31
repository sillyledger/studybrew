import Link from "@/components/SiteLink";
import HelpArticle from "@/components/help/HelpArticle";
import HelpTip from "@/components/help/HelpTip";
import Rich from "@/components/help/Rich";
import { APP_WELCOME_URL } from "@/lib/site";
import { getDict, localizeHref } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

const TOPIC = "getting-started";
const ARTICLE = "using-on-your-phone";

const P = "my-4 text-[0.92rem] leading-[1.75] text-white/80";
const H2 = "mb-3 mt-11 text-[1.3rem] font-bold tracking-[-0.03em]";
const B = "font-bold text-text-primary";
const LINK = "border-b border-teal-dim pb-px font-medium text-teal";

const STEPS_EN: { title: React.ReactNode; body: React.ReactNode }[] = [
  {
    title: (
      <>
        Open{" "}
        <a href={APP_WELCOME_URL} className={LINK}>
          app.studybrew.co
        </a>
      </>
    ),
    body: "in Safari, Chrome or any browser.",
  },
  { title: "Sign in", body: "with your email. Your notes and words are the same on every device." },
];

const AROUND_EN: React.ReactNode[] = [
  <>
    Tap the <b className={B}>menu</b> button at the top left to open Today, Stories, Reads, Review, Words and your
    notebooks.
  </>,
  <>
    Tap <b className={B}>Search</b> at the top to find a note.
  </>,
  "Story audio keeps playing at the bottom of the screen while you read and tap words.",
];

export default function UsingOnYourPhonePage({ locale }: { locale: Locale }) {
  const t = getDict(locale).help.articles["using-on-your-phone"];
  const chrome = getDict(locale).help.chrome;
  const en = locale === "en";

  const appLink = (
    <a href={APP_WELCOME_URL} className={LINK}>
      app.studybrew.co
    </a>
  );

  const steps = en
    ? STEPS_EN
    : t.steps.map((step, i) => ({
        title: i === 0 ? <Rich text={step.title} vars={{ app: appLink }} /> : step.title,
        body: step.body,
      }));

  const around = en
    ? AROUND_EN
    : t.around.map((item) => (
        <Rich
          text={item}
          vars={{
            menu: <b className={B}>{t.menu}</b>,
            search: <b className={B}>{t.search}</b>,
          }}
        />
      ));

  return (
    <HelpArticle locale={locale} topic={TOPIC} article={ARTICLE}>
      <p className={P}>{t.intro}</p>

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

      <h2 className={H2}>{t.aroundHeading}</h2>
      <ul className="my-4 flex flex-col gap-2">
        {around.map((item, i) => (
          <li key={i} className="flex gap-3 text-[0.92rem] leading-[1.75] text-white/80">
            <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <HelpTip variant="tip" label={chrome.tipLabel}>
        {t.tipHome}
      </HelpTip>
      <HelpTip variant="note" label={chrome.noteLabel}>
        {en ? (
          <>
            Apps for iPhone, iPad and Mac are on the{" "}
            <Link href="/roadmap" className={LINK}>
              roadmap
            </Link>
            .
          </>
        ) : (
          <Rich
            text={t.noteApps}
            vars={{
              roadmap: (
                <Link href={localizeHref(locale, "/roadmap")} className={LINK}>
                  {t.roadmap}
                </Link>
              ),
            }}
          />
        )}
      </HelpTip>
    </HelpArticle>
  );
}
