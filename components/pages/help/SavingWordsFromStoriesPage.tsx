import HelpArticle from "@/components/help/HelpArticle";
import HelpTip from "@/components/help/HelpTip";
import Rich from "@/components/help/Rich";
import { getDict } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

const TOPIC = "stories-audio";
const ARTICLE = "saving-words-from-stories";

const P = "my-4 text-[0.92rem] leading-[1.75] text-white/80";
const H2 = "mb-3 mt-11 text-[1.3rem] font-bold tracking-[-0.03em]";
const B = "font-bold text-text-primary";

export default function SavingWordsFromStoriesPage({ locale }: { locale: Locale }) {
  const t = getDict(locale).help.articles["saving-words-from-stories"];
  const chrome = getDict(locale).help.chrome;
  const en = locale === "en";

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
              <b className={B}>{step.title}</b>{" "}
              <Rich text={step.body} vars={{ words: <b className={B}>{t.words}</b> }} />
            </p>
          </li>
        ))}
      </ol>

      <h2 className={H2}>{t.knowHeading}</h2>
      <p className={P}>
        {en ? (
          <>
            Many stories start with 3 words to know. They have a{" "}
            <span className="underline decoration-yellow decoration-dotted decoration-2 underline-offset-[4px]">
              dotted yellow line
            </span>{" "}
            in the text until you save them.
          </>
        ) : (
          <Rich
            text={t.knowBody}
            vars={{
              dotted: (
                <span className="underline decoration-yellow decoration-dotted decoration-2 underline-offset-[4px]">
                  {t.dotted}
                </span>
              ),
            }}
          />
        )}
      </p>

      <h2 className={H2}>{t.quizHeading}</h2>
      <p className={P}>{t.quizBody}</p>

      <HelpTip variant="tip" label={chrome.tipLabel}>
        {t.tipKeep}
      </HelpTip>
    </HelpArticle>
  );
}
