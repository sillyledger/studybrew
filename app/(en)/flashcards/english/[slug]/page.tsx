import type { Metadata } from "next";
import FlashcardDeckPage from "@/components/pages/FlashcardDeckPage";
import { getCategory } from "@/app/(en)/flashcards/english/data";
import { getDict, withSuffix } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  const t = getDict("en").flashcards;

  if (!category) {
    return { title: t.deckNotFound };
  }

  return {
    title: withSuffix(category.name, t.deckMetaSuffix),
    description: category.description,
    alternates: pageAlternates(`/flashcards/english/${slug}`),
  };
}

export default async function DeckPage({ params }: Props) {
  const { slug } = await params;
  return <FlashcardDeckPage locale="en" slug={slug} />;
}
