import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import FlashcardDeck from "@/components/FlashcardDeck";
import { getCategory } from "@/app/(en)/flashcards/english/data";
import { getDict } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

/** Shared by app/(en)/flashcards/english/[slug] and its /zh twin. */
export default function FlashcardDeckPage({ locale, slug }: { locale: Locale; slug: string }) {
  const category = getCategory(slug);
  if (!category || !category.cards || category.cards.length === 0) notFound();

  const copy = (getDict(locale).flashcards.categories as Record<string, { name: string }>)[slug];
  const name = copy?.name ?? category.name;

  return (
    <main className="flex flex-1 flex-col">
      <Nav />

      <div className="mx-auto w-full max-w-[1180px] px-6 pb-20 pt-8 md:px-14 md:pb-24 md:pt-12">
        <FlashcardDeck name={name} slug={slug} cards={category.cards} locale={locale} />
      </div>
    </main>
  );
}
