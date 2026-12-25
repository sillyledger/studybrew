import Nav from "@/components/Nav";
import WordGame from "@/components/WordGame";
import { getDict } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

/** /practice/word-game in every language. The game itself runs in the browser
    (the Daily word follows the visitor's own date). */
export default function WordGamePage({ locale }: { locale: Locale }) {
  const t = getDict(locale).practice.wordGame;

  return (
    <main className="flex flex-1 flex-col">
      <Nav />
      <div className="mx-auto w-full max-w-[600px] px-4 pb-16 pt-3 sm:px-6 md:pb-24 md:pt-14">
        <h1 className="text-center text-[clamp(1.4rem,5vw,2.9rem)] font-bold leading-[1.08] [text-wrap:balance]">
          {t.title}
        </h1>
        <p className="mx-auto mt-1.5 max-w-[48ch] text-center text-[0.88rem] leading-[1.45] text-text-muted [text-wrap:balance] md:mt-4 md:text-[1.02rem]">
          {t.intro}
        </p>
        <WordGame t={t} locale={locale} />
      </div>
    </main>
  );
}
