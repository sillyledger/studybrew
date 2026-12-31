import Link from "@/components/SiteLink";
import HelpArticle from "@/components/help/HelpArticle";
import HelpTip from "@/components/help/HelpTip";
import Rich from "@/components/help/Rich";
import { getDict, localizeHref } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

const TOPIC = "account-plans";
const ARTICLE = "beta-codes";

const P = "my-4 text-[0.92rem] leading-[1.75] text-white/80";
const H2 = "mb-3 mt-11 text-[1.3rem] font-bold tracking-[-0.03em]";
const B = "font-bold text-text-primary";
const LINK = "border-b border-teal-dim pb-px font-medium text-teal";

export default function BetaCodesPage({ locale }: { locale: Locale }) {
  const t = getDict(locale).help.articles["beta-codes"];
  const chrome = getDict(locale).help.chrome;
  const en = locale === "en";

  const steps = en
    ? [
        {
          title: (
            <Link href="/help/getting-started/trying-without-an-account" className={LINK}>
              Make a free account.
            </Link>
          ),
          body: " Codes don't work for guests.",
        },
        {
          title: "Open Settings",
          body: (
            <>
              , then <b className={B}>Plan</b>.
            </>
          ),
        },
        {
          title: "Enter your code",
          body: (
            <>
              {" "}
              and tap <b className={B}>Apply</b>.
            </>
          ),
        },
      ]
    : [
        {
          title: (
            <Link href={localizeHref(locale, "/help/getting-started/trying-without-an-account")} className={LINK}>
              {t.stepAccount}
            </Link>
          ),
          body: t.stepAccountBody,
        },
        {
          title: t.stepSettings,
          body: <Rich text={t.stepSettingsBody} vars={{ plan: <b className={B}>{t.plan}</b> }} />,
        },
        {
          title: t.stepCode,
          body: <Rich text={t.stepCodeBody} vars={{ apply: <b className={B}>{t.apply}</b> }} />,
        },
      ];

  return (
    <HelpArticle locale={locale} topic={TOPIC} article={ARTICLE}>
      <p className={P}>{t.intro1}</p>

      <p className={P}>{t.intro2}</p>

      <ol className="my-5 flex flex-col gap-4">
        {steps.map((step, i) => (
          <li key={i} className="flex gap-3.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-teal-tint text-[0.78rem] font-bold text-teal">
              {i + 1}
            </span>
            <p className="pt-0.5 text-[0.92rem] leading-[1.75] text-white/80">
              <b className={B}>{step.title}</b>
              {step.body}
            </p>
          </li>
        ))}
      </ol>

      <h2 className={H2}>{t.troubleHeading}</h2>
      <ul className="my-4 flex flex-col gap-2">
        {t.trouble.map((item) => (
          <li key={item.title} className="flex gap-3 text-[0.92rem] leading-[1.75] text-white/80">
            <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
            <span>
              <b className={B}>{item.title}</b> {item.body}
            </span>
          </li>
        ))}
      </ul>

      <HelpTip variant="note" label={chrome.noteLabel}>
        {t.noteOne}
      </HelpTip>

      <p className={P}>
        {en ? (
          <>
            Still stuck?{" "}
            <Link href="/contact" className={LINK}>
              Contact us
            </Link>
            .
          </>
        ) : (
          <Rich
            text={t.stuck}
            vars={{
              contact: (
                <Link href={localizeHref(locale, "/contact")} className={LINK}>
                  {t.contact}
                </Link>
              ),
            }}
          />
        )}
      </p>
    </HelpArticle>
  );
}
