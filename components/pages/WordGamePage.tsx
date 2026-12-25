import Nav from "@/components/Nav";
import WordGame from "@/components/WordGame";
import { getDict } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

/** /practice/word-game in every language. The game itself runs in the browser
    (the Daily word follows the visitor's own date). */
export default function WordGamePage({ locale }: { locale: Locale }) {
  const t = getDict(locale).practice.wordGame;

  return (
    // At least a screen high, so the footer starts below it.
    <main className="flex min-h-[100dvh] flex-1 flex-col">
      <Nav />
      <div className="mx-auto w-full max-w-[600px] px-4 pb-10 sm:px-6 md:pt-2">
        <WordGame t={t} locale={locale} />
      </div>
    </main>
  );
}
