import Link from "@/components/SiteLink";
import HelpArticle from "@/components/help/HelpArticle";
import HelpTip from "@/components/help/HelpTip";
import Rich from "@/components/help/Rich";
import { getDict, localizeHref } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

const TOPIC = "privacy-data";
const ARTICLE = "what-study-brew-stores";

const P = "my-4 text-[0.92rem] leading-[1.75] text-white/80";
const H2 = "mb-3 mt-11 text-[1.3rem] font-bold tracking-[-0.03em]";
const LINK = "border-b border-teal-dim pb-px font-medium text-teal";

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="my-4 flex flex-col gap-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[0.92rem] leading-[1.75] text-white/80">
          <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function WhatStudyBrewStoresPage({ locale }: { locale: Locale }) {
  const t = getDict(locale).help.articles["what-study-brew-stores"];
  const chrome = getDict(locale).help.chrome;
  const en = locale === "en";

  return (
    <HelpArticle locale={locale} topic={TOPIC} article={ARTICLE}>
      <p className={P}>{t.intro}</p>

      <h2 className={H2}>{t.keepHeading}</h2>
      <Bullets items={t.keep} />

      <h2 className={H2}>{t.neverHeading}</h2>
      <Bullets items={t.never} />
      <p className={P}>{t.noTracking}</p>

      <HelpTip variant="tip" label={chrome.tipLabel}>
        {t.tipPdf}
      </HelpTip>

      <p className={P}>
        {en ? (
          <>
            All the details are in the{" "}
            <Link href="/privacy" className={LINK}>
              Privacy Policy
            </Link>
            .
          </>
        ) : (
          <Rich
            text={t.policy}
            vars={{
              policy: (
                <Link href={localizeHref(locale, "/privacy")} className={LINK}>
                  {t.policyLink}
                </Link>
              ),
            }}
          />
        )}
      </p>
    </HelpArticle>
  );
}
