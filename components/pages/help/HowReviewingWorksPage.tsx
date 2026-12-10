import HelpArticle from "@/components/help/HelpArticle";
import HelpTip from "@/components/help/HelpTip";
import Rich from "@/components/help/Rich";
import ReviewPreview from "@/components/help/ReviewPreview";
import { getDict } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

const TOPIC = "words-review";
const ARTICLE = "how-reviewing-works";

const P = "my-4 text-[0.92rem] leading-[1.75] text-white/80";
const H2 = "mb-3 mt-11 text-[1.3rem] font-bold tracking-[-0.03em]";
const B = "font-bold text-text-primary";
const KEY = "rounded border border-line-strong bg-panel-2 px-1.5 py-px font-sans text-[0.82em] text-text-primary";

const RATING_COLORS = ["text-coral", "text-teal", "text-blue"];

const TH = "px-4 py-2.5 text-left text-[0.64rem] font-bold uppercase tracking-[0.12em] text-text-muted-2";

export default function HowReviewingWorksPage({ locale }: { locale: Locale }) {
  const t = getDict(locale).help.articles["how-reviewing-works"];
  const chrome = getDict(locale).help.chrome;
  const en = locale === "en";

  return (
    <HelpArticle locale={locale} topic={TOPIC} article={ARTICLE}>
      <p className={P}>{t.intro}</p>

      <ReviewPreview
        text={{
          label: t.previewLabel,
          where: t.previewWhere,
          frontAria: t.previewFront,
          backAria: t.previewBack,
          hint: t.previewHint,
          again: t.again,
          good: t.good,
          easy: t.easy,
        }}
      />

      <h2 className={H2}>{t.stepsHeading}</h2>
      <ol className="my-5 flex flex-col gap-4">
        {t.steps.map((step, i) => (
          <li key={i} className="flex gap-3.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-teal-tint text-[0.78rem] font-bold text-teal">
              {i + 1}
            </span>
            <p className="pt-0.5 text-[0.92rem] leading-[1.75] text-white/80">
              <b className={B}>{step.title}</b>{" "}
              {en && i === 2 ? (
                <>
                  Tap <b className={B}>Again</b> if you forgot, <b className={B}>Good</b> if you knew it, or{" "}
                  <b className={B}>Easy</b> if it was very easy.
                </>
              ) : (
                <Rich
                  text={step.body}
                  vars={{
                    review: <b className={B}>{t.review}</b>,
                    today: <b className={B}>{t.today}</b>,
                    again: <b className={B}>{t.again}</b>,
                    good: <b className={B}>{t.good}</b>,
                    easy: <b className={B}>{t.easy}</b>,
                  }}
                />
              )}
            </p>
          </li>
        ))}
      </ol>

      <h2 className={H2}>{t.whenHeading}</h2>
      <div className="my-5 overflow-x-auto rounded-[12px] border border-line">
        <table className="w-full border-collapse text-[0.86rem]">
          <thead className="bg-panel-2">
            <tr>
              <th className={TH}>{t.thYou}</th>
              <th className={TH}>{t.thBack}</th>
            </tr>
          </thead>
          <tbody>
            {t.ratings.map((row, i) => (
              <tr key={row.label} className="border-t border-line">
                <th scope="row" className={`px-4 py-3 text-left font-semibold ${RATING_COLORS[i]}`}>
                  {row.label}
                </th>
                <td className="px-4 py-3 text-white/80">{row.when}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className={H2}>{t.cupHeading}</h2>
      <p className={P}>
        {en ? (
          <>
            The cup shows how many words are waiting. <b className={B}>Good</b> and <b className={B}>Easy</b> take a sip.{" "}
            <b className={B}>Again</b> keeps the word in the cup until you get it.
          </>
        ) : (
          <Rich
            text={t.cupBody}
            vars={{
              good: <b className={B}>{t.good}</b>,
              easy: <b className={B}>{t.easy}</b>,
              again: <b className={B}>{t.again}</b>,
            }}
          />
        )}
      </p>
      <p className={P}>{t.cupBody2}</p>
      <div className="my-5 grid grid-cols-1 gap-3 min-[420px]:grid-cols-3">
        {t.cups.map((c) => (
          <div key={c.name} className="rounded-[12px] border border-line bg-panel-2 px-3 py-3.5 text-center">
            <div className="text-[0.9rem] font-semibold text-text-primary">{c.name}</div>
            <div className="mt-1 text-[0.76rem] text-text-muted">{c.size}</div>
          </div>
        ))}
      </div>

      <h2 className={H2}>{t.streakHeading}</h2>
      <p className={P}>
        {en ? (
          <>
            Review at least one word each day to keep your streak going. You can see it in Review, next to{" "}
            <b className={B}>Learned this week</b> and <b className={B}>Reviewed today</b>.
          </>
        ) : (
          <Rich
            text={t.streakBody}
            vars={{
              learned: <b className={B}>{t.learned}</b>,
              reviewed: <b className={B}>{t.reviewed}</b>,
            }}
          />
        )}
      </p>

      <HelpTip variant="tip" label={chrome.tipLabel}>
        {en ? (
          <>
            On a computer, press <kbd className={KEY}>Space</kbd> to flip the card and <kbd className={KEY}>1</kbd>,{" "}
            <kbd className={KEY}>2</kbd> or <kbd className={KEY}>3</kbd> to rate it.
          </>
        ) : (
          <Rich
            text={t.tipKeys}
            vars={{
              space: <kbd className={KEY}>{t.space}</kbd>,
              one: <kbd className={KEY}>{t.one}</kbd>,
              two: <kbd className={KEY}>{t.two}</kbd>,
              three: <kbd className={KEY}>{t.three}</kbd>,
            }}
          />
        )}
      </HelpTip>
    </HelpArticle>
  );
}
