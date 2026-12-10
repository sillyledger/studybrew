import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CharacterDetailPage from "@/components/pages/CharacterDetailPage";
import { characters, getCharacter } from "@/lib/characters";
import { pageAlternates } from "@/lib/i18n/metadata";

export const revalidate = 60;

export function generateStaticParams() {
  return characters.map((character) => ({ slug: character.slug }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

function firstSentence(text: string) {
  return text.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? text;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const character = getCharacter(slug);
  if (!character) return { title: "Character Not Found | Study Brew" };
  return {
    title: `${character.name}, ${character.role} | Study Brew Stories`,
    description:
      character.metaDescription ??
      `${firstSentence(character.bio)} Short English stories for B1–B2 learners.`,
    alternates: pageAlternates(`/stories/characters/${slug}`),
  };
}

export default async function Character({ params }: Props) {
  const { slug } = await params;
  if (!getCharacter(slug)) notFound();
  return <CharacterDetailPage locale="en" slug={slug} />;
}
