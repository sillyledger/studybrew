import type { Metadata } from "next";
import FlashcardDeckPage from "@/components/pages/FlashcardDeckPage";
import { CATEGORIES, getCategory } from "@/app/(en)/flashcards/english/data";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return CATEGORIES.filter((c) => c.available && (c.cards?.length ?? 0) > 0).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  const t = getDict("zh-TW").flashcards;
  const copy = (t.categories as Record<string, { name: string; description: string }>)[slug];

  if (!category) {
    return { title: t.deckNotFound };
  }

  return {
    title: `${copy?.name ?? category.name}${t.deckMetaSuffix}`,
    description: copy?.description ?? category.description,
    alternates: pageAlternates(`/flashcards/english/${slug}`, "zh-TW"),
  };
}

export default async function DeckPage({ params }: Props) {
  const { slug } = await params;
  return <FlashcardDeckPage locale="zh-TW" slug={slug} />;
}
