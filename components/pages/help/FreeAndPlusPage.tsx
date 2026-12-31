import Link from "@/components/SiteLink";
import HelpArticle from "@/components/help/HelpArticle";
import HelpTip from "@/components/help/HelpTip";
import Rich from "@/components/help/Rich";
import { getDict, localizeHref } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

const TOPIC = "account-plans";
const ARTICLE = "free-and-plus";

const P = "my-4 text-[0.92rem] leading-[1.75] text-white/80";
const H2 = "mb-3 mt-11 text-[1.3rem] font-bold tracking-[-0.03em]";
const LINK = "border-b border-teal-dim pb-px font-medium text-teal";

const TH = "px-4 py-2.5 text-left text-[0.64rem] font-bold uppercase tracking-[0.12em] text-text-muted-2";

export default function FreeAndPlusPage({ locale }: { locale: Locale }) {
  const t = getDict(locale).help.articles["free-and-plus"];
  const chrome = getDict(locale).help.chrome;
  const en = locale === "en";

  return (
    <HelpArticle locale={locale} topic={TOPIC} article={ARTICLE}>
      <p className={P}>{t.intro}</p>

      <div className="my-5 overflow-x-auto rounded-[12px] border border-line">
        <table className="w-full border-collapse text-[0.86rem]">
          <thead className="bg-panel-2">
            <tr>
              <th className={TH}>
                <span className="sr-only">{t.featureSr}</span>
              </th>
              <th className={TH}>{t.free}</th>
              <th className={TH}>{t.plus}</th>
            </tr>
          </thead>
          <tbody>
            {t.plans.map((row) => (
              <tr key={row.label} className="border-t border-line">
                <th scope="row" className="px-4 py-3 text-left font-normal text-white/80">
                  {row.label}
                </th>
                <td className="px-4 py-3 text-text-primary">{row.free}</td>
                <td className="px-4 py-3 font-semibold text-teal">{row.plus}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className={H2}>{t.limitHeading}</h2>
      <p className={P}>{t.limitBody}</p>

      <h2 className={H2}>{t.payHeading}</h2>
      <p className={P}>
        {en ? (
          <>
            Plus is a yearly subscription. It renews each year until you cancel, and you can cancel anytime. In
            mainland China you can also choose one year that you pay once and that doesn&apos;t renew. Alipay and card
            work for both the yearly plan and the one-year option there. See the prices on the{" "}
            <Link href="/pricing" className={LINK}>
              Pricing page
            </Link>
            .
          </>
        ) : (
          <Rich
            text={t.payBody}
            vars={{
              pricing: (
                <Link href={localizeHref(locale, "/pricing")} className={LINK}>
                  {t.pricing}
                </Link>
              ),
            }}
          />
        )}
      </p>

      <HelpTip variant="note" label={chrome.noteLabel}>
        {t.noteStop}
      </HelpTip>
    </HelpArticle>
  );
}
