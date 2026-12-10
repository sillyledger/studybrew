import HelpArticle from "@/components/help/HelpArticle";
import HelpTip from "@/components/help/HelpTip";
import Rich from "@/components/help/Rich";
import { getDict } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

const TOPIC = "getting-started";
const ARTICLE = "trying-without-an-account";

const P = "my-4 text-[0.92rem] leading-[1.75] text-white/80";
const H2 = "mb-3 mt-11 text-[1.3rem] font-bold tracking-[-0.03em]";
const B = "font-bold text-text-primary";

const GUEST_EN = [
  "Read every story and read",
  "Tap words and save them",
  "Review your words every day",
  "Paste text into a note",
];

const ACCOUNT_EN = ["Importing links and files", "Using a beta code", "Your words on another phone or computer"];

const STEPS_EN: { title: React.ReactNode; body: React.ReactNode }[] = [
  {
    title: "Tap Make an account.",
    body: (
      <>
        You find it at the top of <b className={B}>Today</b>.
      </>
    ),
  },
  { title: "Type your email.", body: "All email works, including QQ, 163, Gmail and Outlook." },
  { title: "Tap the link", body: "in the email from Study Brew." },
];

function Bullets({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="my-4 flex flex-col gap-2">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 text-[0.92rem] leading-[1.75] text-white/80">
          <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function TryingWithoutAnAccountPage({ locale }: { locale: Locale }) {
  const t = getDict(locale).help.articles["trying-without-an-account"];
  const chrome = getDict(locale).help.chrome;
  const en = locale === "en";

  const steps = en
    ? STEPS_EN
    : t.steps.map((step) => ({
        title: step.title,
        body: <Rich text={step.body} vars={{ today: <b className={B}>{t.today}</b> }} />,
      }));

  return (
    <HelpArticle locale={locale} topic={TOPIC} article={ARTICLE}>
      <p className={P}>{t.intro}</p>

      <h2 className={H2}>{t.guestHeading}</h2>
      <Bullets items={t.guest} />

      <h2 className={H2}>{t.accountHeading}</h2>
      <Bullets items={t.account} />

      <h2 className={H2}>{t.makeHeading}</h2>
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
      <p className={P}>{t.stays}</p>

      <HelpTip variant="note" label={chrome.noteLabel}>
        {t.note}
      </HelpTip>
    </HelpArticle>
  );
}
