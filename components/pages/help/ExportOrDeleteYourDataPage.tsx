import Link from "@/components/SiteLink";
import HelpArticle from "@/components/help/HelpArticle";
import HelpTip from "@/components/help/HelpTip";
import Rich from "@/components/help/Rich";
import { getDict, localizeHref } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

const TOPIC = "privacy-data";
const ARTICLE = "export-or-delete-your-data";

const P = "my-4 text-[0.92rem] leading-[1.75] text-white/80";
const H2 = "mb-3 mt-11 text-[1.3rem] font-bold tracking-[-0.03em]";
const B = "font-bold text-text-primary";
const LINK = "border-b border-teal-dim pb-px font-medium text-teal";

export default function ExportOrDeleteYourDataPage({ locale }: { locale: Locale }) {
  const t = getDict(locale).help.articles["export-or-delete-your-data"];
  const chrome = getDict(locale).help.chrome;
  const en = locale === "en";

  const steps = en
    ? [
        {
          title: "Open Settings",
          body: (
            <>
              , then <b className={B}>Account</b>.
            </>
          ),
        },
        { title: "Tap Delete my account", body: " at the bottom." },
      ]
    : [
        {
          title: t.stepSettings,
          body: <Rich text={t.stepSettingsBody} vars={{ account: <b className={B}>{t.account}</b> }} />,
        },
        { title: t.stepDelete, body: t.stepDeleteBody },
      ];

  return (
    <HelpArticle locale={locale} topic={TOPIC} article={ARTICLE}>
      <h2 className={H2}>{t.downloadHeading}</h2>
      <p className={P}>
        {en ? (
          <>
            Go to <b className={B}>Words</b> and tap{" "}
            <Link href="/help/words-review/export-your-words" className={LINK}>
              Export
            </Link>
            .
          </>
        ) : (
          <Rich
            text={t.downloadBody}
            vars={{
              words: <b className={B}>{t.words}</b>,
              export: (
                <Link href={localizeHref(locale, "/help/words-review/export-your-words")} className={LINK}>
                  {t.export}
                </Link>
              ),
            }}
          />
        )}
      </p>

      <h2 className={H2}>{t.deleteHeading}</h2>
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
      <p className={P}>{t.afterDelete}</p>

      <HelpTip variant="tip" label={chrome.tipLabel}>
        {t.tipExport}
      </HelpTip>

      <h2 className={H2}>{t.elseHeading}</h2>
      <p className={P}>
        {en ? (
          <>
            <Link href="/contact" className={LINK}>
              Email us
            </Link>{" "}
            and we&apos;ll help you see, fix or delete your data.
          </>
        ) : (
          <Rich
            text={t.elseBody}
            vars={{
              email: (
                <Link href={localizeHref(locale, "/contact")} className={LINK}>
                  {t.email}
                </Link>
              ),
            }}
          />
        )}
      </p>
    </HelpArticle>
  );
}
