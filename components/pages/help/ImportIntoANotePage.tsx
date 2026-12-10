import HelpArticle from "@/components/help/HelpArticle";
import HelpTip from "@/components/help/HelpTip";
import ImportPreview from "@/components/help/ImportPreview";
import Rich from "@/components/help/Rich";
import { getDict } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

const TOPIC = "notes-notebooks";
const ARTICLE = "import-into-a-note";

const P = "my-4 text-[0.92rem] leading-[1.75] text-white/80";
const H2 = "mb-3 mt-11 text-[1.3rem] font-bold tracking-[-0.03em]";
const B = "font-bold text-text-primary";
const CODE = "rounded border border-line-strong bg-panel-2 px-1.5 py-px font-sans text-[0.82em] text-text-primary";

const STEPS_EN: { title: string; body: React.ReactNode }[] = [
  {
    title: "Paste a link.",
    body: "Paste the address of an article or web page. Study Brew keeps the text and leaves out menus and ads.",
  },
  {
    title: "Upload a file.",
    body: (
      <>
        Choose a Word file (<code className={CODE}>.docx</code>), a text file (<code className={CODE}>.txt</code>) or a
        PDF.
      </>
    ),
  },
  {
    title: "Paste text.",
    body: "Paste or type anything: class notes, an email, a chapter.",
  },
];

const LIMITS_EN = [
  { label: "Imports per month", free: "3", plus: "100" },
  { label: "PDF pages per import", free: "10", plus: "300" },
  { label: "Word or text file size", free: "4 MB", plus: "4 MB" },
  { label: "PDF file size", free: "50 MB", plus: "50 MB" },
];

const TH = "px-4 py-2.5 text-left text-[0.64rem] font-bold uppercase tracking-[0.12em] text-text-muted-2";

export default function ImportIntoANotePage({ locale }: { locale: Locale }) {
  const t = getDict(locale).help.articles["import-into-a-note"];
  const chrome = getDict(locale).help.chrome;
  const en = locale === "en";

  const steps = en
    ? STEPS_EN
    : t.steps.map((step) => ({
        title: step.title,
        body: (
          <Rich
            text={step.body}
            vars={{
              docx: <code className={CODE}>{t.docx}</code>,
              txt: <code className={CODE}>{t.txt}</code>,
            }}
          />
        ),
      }));

  return (
    <HelpArticle locale={locale} topic={TOPIC} article={ARTICLE}>
      <p className={P}>{t.intro}</p>

      <ImportPreview
        text={{
          label: t.previewLabel,
          where: t.previewWhere,
          title: t.previewTitle,
          badge: t.previewBadge,
          aria: t.previewAria,
          tabs: t.previewTabs,
          cta: t.previewCta,
        }}
      />

      <h2 className={H2}>{t.waysHeading}</h2>
      <ol className="my-5 flex flex-col gap-4">
        {steps.map((step, i) => (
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
      <p className={P}>
        {en ? (
          <>
            Then press <b className={B}>Import</b>. The note opens straight away and is saved in the notebook you
            imported it into.
          </>
        ) : (
          <Rich text={t.afterSteps} vars={{ import: <b className={B}>{t.import}</b> }} />
        )}
      </p>

      <HelpTip variant="tip" label={chrome.tipLabel}>
        {t.tipGuest}
      </HelpTip>

      <h2 className={H2}>{t.pdfHeading}</h2>
      <p className={P}>{t.pdfBody}</p>

      <h2 className={H2}>{t.limitsHeading}</h2>
      <div className="my-5 overflow-x-auto rounded-[12px] border border-line">
        <table className="w-full border-collapse text-[0.86rem]">
          <thead className="bg-panel-2">
            <tr>
              <th className={TH}>
                <span className="sr-only">{t.limitSr}</span>
              </th>
              <th className={TH}>{t.free}</th>
              <th className={TH}>{t.plus}</th>
            </tr>
          </thead>
          <tbody>
            {t.limits.map((row) => (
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

      <HelpTip variant="note" label={chrome.noteLabel}>
        {t.noteLimits}
      </HelpTip>
    </HelpArticle>
  );
}
