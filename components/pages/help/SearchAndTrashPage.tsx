import HelpArticle from "@/components/help/HelpArticle";
import HelpTip from "@/components/help/HelpTip";
import Rich from "@/components/help/Rich";
import { getDict } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

const TOPIC = "notes-notebooks";
const ARTICLE = "search-and-trash";

const P = "my-4 text-[0.92rem] leading-[1.75] text-white/80";
const H2 = "mb-3 mt-11 text-[1.3rem] font-bold tracking-[-0.03em]";
const B = "font-bold text-text-primary";
const KEY = "rounded border border-line-strong bg-panel-2 px-1.5 py-px font-sans text-[0.82em] text-text-primary";

const TH = "px-4 py-2.5 text-left text-[0.64rem] font-bold uppercase tracking-[0.12em] text-text-muted-2";

export default function SearchAndTrashPage({ locale }: { locale: Locale }) {
  const t = getDict(locale).help.articles["search-and-trash"];
  const chrome = getDict(locale).help.chrome;
  const en = locale === "en";

  return (
    <HelpArticle locale={locale} topic={TOPIC} article={ARTICLE}>
      <h2 className={H2}>{t.searchHeading}</h2>
      <p className={P}>
        {en ? (
          <>
            Press <kbd className={KEY}>⌘K</kbd> (<kbd className={KEY}>Ctrl+K</kbd> on Windows), or tap{" "}
            <b className={B}>Search</b> in the menu. Type to find notebooks and notes by title or text.
          </>
        ) : (
          <Rich
            text={t.searchBody}
            vars={{
              cmd: <kbd className={KEY}>{t.cmd}</kbd>,
              ctrl: <kbd className={KEY}>{t.ctrl}</kbd>,
              search: <b className={B}>{t.search}</b>,
            }}
          />
        )}
      </p>
      <p className={P}>
        {en ? (
          <>
            Before you type, you see your 5 latest notes. Use the arrow keys and <b className={B}>Enter</b> to open one, and{" "}
            <b className={B}>Esc</b> to close.
          </>
        ) : (
          <Rich
            text={t.searchBody2}
            vars={{ enter: <b className={B}>{t.enter}</b>, esc: <b className={B}>{t.esc}</b> }}
          />
        )}
      </p>

      <h2 className={H2}>{t.trashHeading}</h2>
      <p className={P}>
        {en ? (
          <>
            Deleted notebooks and notes go to <b className={B}>Trash</b>, in the menu under My notes.
          </>
        ) : (
          <Rich text={t.trashBody} vars={{ trash: <b className={B}>{t.trash}</b> }} />
        )}
      </p>
      <div className="my-5 overflow-x-auto rounded-[12px] border border-line">
        <table className="w-full border-collapse text-[0.86rem]">
          <thead className="bg-panel-2">
            <tr>
              <th className={TH}>{t.thButton}</th>
              <th className={TH}>{t.thDoes}</th>
            </tr>
          </thead>
          <tbody>
            {t.buttons.map((row) => (
              <tr key={row.label} className="border-t border-line">
                <th scope="row" className="px-4 py-3 text-left font-semibold text-text-primary">
                  {row.label}
                </th>
                <td className="px-4 py-3 text-white/80">{row.does}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <HelpTip variant="note" label={chrome.noteLabel}>
        {t.noteTrash}
      </HelpTip>
    </HelpArticle>
  );
}
