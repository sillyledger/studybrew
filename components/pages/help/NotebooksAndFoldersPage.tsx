import Link from "@/components/SiteLink";
import HelpArticle from "@/components/help/HelpArticle";
import HelpTip from "@/components/help/HelpTip";
import Rich from "@/components/help/Rich";
import { getDict, localizeHref } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

const TOPIC = "notes-notebooks";
const ARTICLE = "notebooks-and-folders";

const P = "my-4 text-[0.92rem] leading-[1.75] text-white/80";
const H2 = "mb-3 mt-11 text-[1.3rem] font-bold tracking-[-0.03em]";
const B = "font-bold text-text-primary";
const LINK = "border-b border-teal-dim pb-px font-medium text-teal";

const STEPS_EN: { title: string; body?: React.ReactNode }[] = [
  { title: "Tap New folder", body: "inside a notebook." },
  { title: "Name it and pick a colour." },
  {
    title: "Move notes in",
    body: (
      <>
        with <b className={B}>Move to</b> in a note&apos;s menu.
      </>
    ),
  },
];

export default function NotebooksAndFoldersPage({ locale }: { locale: Locale }) {
  const t = getDict(locale).help.articles["notebooks-and-folders"];
  const chrome = getDict(locale).help.chrome;
  const en = locale === "en";

  const steps = en
    ? STEPS_EN
    : t.steps.map((step) => ({
        title: step.title,
        body: step.body ? <Rich text={step.body} vars={{ moveTo: <b className={B}>{t.moveTo}</b> }} /> : undefined,
      }));

  return (
    <HelpArticle locale={locale} topic={TOPIC} article={ARTICLE}>
      <p className={P}>{t.intro}</p>

      <h2 className={H2}>{t.makeHeading}</h2>
      <p className={P}>
        {en ? (
          <>
            Go to <b className={B}>Notebooks</b> and tap <b className={B}>New notebook</b>. Give it a name.
          </>
        ) : (
          <Rich
            text={t.makeBody}
            vars={{
              notebooks: <b className={B}>{t.notebooks}</b>,
              newNotebook: <b className={B}>{t.newNotebook}</b>,
            }}
          />
        )}
      </p>

      <h2 className={H2}>{t.addHeading}</h2>
      <p className={P}>
        {en ? (
          <>
            Open a notebook and tap <b className={B}>New note</b>. You can also{" "}
            <Link href="/help/notes-notebooks/import-into-a-note" className={LINK}>
              import
            </Link>{" "}
            a web page, a file or text.
          </>
        ) : (
          <Rich
            text={t.addBody}
            vars={{
              newNote: <b className={B}>{t.newNote}</b>,
              import: (
                <Link href={localizeHref(locale, "/help/notes-notebooks/import-into-a-note")} className={LINK}>
                  {t.import}
                </Link>
              ),
            }}
          />
        )}
      </p>

      <h2 className={H2}>{t.foldersHeading}</h2>
      <ol className="my-5 flex flex-col gap-4">
        {steps.map((step, i) => (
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
      <p className={P}>
        {en ? (
          <>
            Notes that are not in a folder are listed under <b className={B}>Notes not in a folder</b>.
          </>
        ) : (
          <Rich text={t.noFolder} vars={{ label: <b className={B}>{t.noFolderLabel}</b> }} />
        )}
      </p>

      <h2 className={H2}>{t.wordsHeading}</h2>
      <p className={P}>
        {en ? (
          <>
            Each notebook lists the words you saved in its notes, under <b className={B}>Words in this notebook</b>.
          </>
        ) : (
          <Rich text={t.wordsBody} vars={{ label: <b className={B}>{t.wordsLabel}</b> }} />
        )}
      </p>

      <HelpTip variant="note" label={chrome.noteLabel}>
        {en ? (
          <>
            Free includes 1 notebook with as many folders as you like.{" "}
            <Link href="/help/account-plans/free-and-plus" className={LINK}>
              Plus
            </Link>{" "}
            has unlimited notebooks.
          </>
        ) : (
          <Rich
            text={t.notePlan}
            vars={{
              plus: (
                <Link href={localizeHref(locale, "/help/account-plans/free-and-plus")} className={LINK}>
                  {t.plus}
                </Link>
              ),
            }}
          />
        )}
      </HelpTip>
    </HelpArticle>
  );
}
