import HelpArticle from "@/components/help/HelpArticle";
import HelpTip from "@/components/help/HelpTip";
import { getDict } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

const TOPIC = "words-review";
const ARTICLE = "export-your-words";

const P = "my-4 text-[0.92rem] leading-[1.75] text-white/80";
const H2 = "mb-3 mt-11 text-[1.3rem] font-bold tracking-[-0.03em]";
const B = "font-bold text-text-primary";

const CHIP_CLASS = "rounded-full border border-line px-3 py-1.5 text-[0.75rem] text-text-muted";

export default function ExportYourWordsPage({ locale }: { locale: Locale }) {
  const t = getDict(locale).help.articles["export-your-words"];
  const chrome = getDict(locale).help.chrome;

  return (
    <HelpArticle locale={locale} topic={TOPIC} article={ARTICLE}>
      <p className={P}>{t.intro}</p>

      <ol className="my-5 flex flex-col gap-4">
        {t.steps.map((step, i) => (
          <li key={i} className="flex gap-3.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-teal-tint text-[0.78rem] font-bold text-teal">
              {i + 1}
            </span>
            <p className="pt-0.5 text-[0.92rem] leading-[1.75] text-white/80">
              <b className={B}>{step.title}</b>
              {step.body && <> {step.body}</>}
            </p>
          </li>
        ))}
      </ol>
      <p className={P}>{t.afterSteps}</p>

      <h2 className={H2}>{t.fileHeading}</h2>
      <p className={P}>{t.fileBody}</p>
      <ul className="my-4 flex flex-wrap gap-2">
        {t.columns.map((col) => (
          <li key={col} className={CHIP_CLASS}>
            {col}
          </li>
        ))}
      </ul>

      <HelpTip variant="tip" label={chrome.tipLabel}>
        {t.tipCsv}
      </HelpTip>
    </HelpArticle>
  );
}
