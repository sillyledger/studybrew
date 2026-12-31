import Link from "@/components/SiteLink";
import HelpArticle from "@/components/help/HelpArticle";
import HelpTip from "@/components/help/HelpTip";
import Rich from "@/components/help/Rich";
import TapWordPreview from "@/components/help/TapWordPreview";
import { getDict, localizeHref } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

const TOPIC = "words-review";
const ARTICLE = "tap-a-word-save-it";

const P = "my-4 text-[0.92rem] leading-[1.75] text-white/80";
const H2 = "mb-3 mt-11 text-[1.3rem] font-bold tracking-[-0.03em]";
const B = "font-bold text-text-primary";
const LINK = "border-b border-teal-dim pb-px font-medium text-teal";

const STEPS_EN: { title: string; body: React.ReactNode }[] = [
  { title: "Tap a word.", body: "Its meaning opens in a small box." },
  { title: "Tap Save word.", body: "The word gets a teal underline everywhere it appears in the text." },
];

const MENU_EN: { title: string; body?: string }[] = [
  { title: "Change meaning:", body: "pick another meaning from the dictionary" },
  { title: "Move to a deck" },
  { title: "Remove" },
];

export default function TapAWordSaveItPage({ locale }: { locale: Locale }) {
  const t = getDict(locale).help.articles["tap-a-word-save-it"];
  const chrome = getDict(locale).help.chrome;
  const en = locale === "en";

  const menu = en ? MENU_EN : t.menu;

  return (
    <HelpArticle locale={locale} topic={TOPIC} article={ARTICLE}>
      <p className={P}>{t.intro}</p>

      <TapWordPreview
        text={{
          label: t.previewLabel,
          where: t.previewWhere,
          save: t.previewSave,
          saved: t.previewSaved,
        }}
      />

      <h2 className={H2}>{t.storiesHeading}</h2>
      <ol className="my-5 flex flex-col gap-4">
        {t.steps.map((step, i) => (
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

      <h2 className={H2}>{t.notesHeading}</h2>
      <p className={P}>
        {en ? (
          <>
            Select a word or a phrase, then tap <b className={B}>+ Save word</b>. Its meaning shows right under it in
            your note. To hide the meanings, turn off <b className={B}>Definitions under words</b> at the top of the
            note.
          </>
        ) : (
          <Rich
            text={t.notesBody}
            vars={{
              saveWord: <b className={B}>{t.saveWord}</b>,
              defs: <b className={B}>{t.defs}</b>,
            }}
          />
        )}
      </p>

      <h2 className={H2}>{t.afterHeading}</h2>
      <p className={P}>
        {en ? (
          <>
            Every saved word goes to <b className={B}>Words</b> and{" "}
            <Link href="/help/words-review/how-reviewing-works" className={LINK}>
              comes back in Review
            </Link>
            . In the word list next to your text, open a word&apos;s menu to:
          </>
        ) : (
          <Rich
            text={t.afterBody}
            vars={{
              words: <b className={B}>{t.words}</b>,
              review: (
                <Link href={localizeHref(locale, "/help/words-review/how-reviewing-works")} className={LINK}>
                  {t.review}
                </Link>
              ),
            }}
          />
        )}
      </p>
      <ul className="my-4 flex flex-col gap-2">
        {menu.map((item) => (
          <li key={item.title} className="flex gap-3 text-[0.92rem] leading-[1.75] text-white/80">
            <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
            <span>
              <b className={B}>{item.title}</b>
              {item.body && <> {item.body}</>}
            </span>
          </li>
        ))}
      </ul>

      <HelpTip variant="tip" label={chrome.tipLabel}>
        {en ? (
          <>
            A{" "}
            <span className="underline decoration-yellow decoration-dotted decoration-2 underline-offset-[4px]">
              dotted yellow line
            </span>{" "}
            marks a word to know for that text. Tap it to see what it means.
          </>
        ) : (
          <Rich
            text={t.tipDotted}
            vars={{
              dotted: (
                <span className="underline decoration-yellow decoration-dotted decoration-2 underline-offset-[4px]">
                  {t.dotted}
                </span>
              ),
            }}
          />
        )}
      </HelpTip>
      <HelpTip variant="note" label={chrome.noteLabel}>
        {t.noteMeanings}
      </HelpTip>
    </HelpArticle>
  );
}
