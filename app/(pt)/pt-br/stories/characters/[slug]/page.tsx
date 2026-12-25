import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CharacterDetailPage from "@/components/pages/CharacterDetailPage";
import { characters, getCharacter } from "@/lib/characters";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

export const revalidate = 60;

export function generateStaticParams() {
  return characters.map((character) => ({ slug: character.slug }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const character = getCharacter(slug);
  if (!character) return { title: "Personagem não encontrado | Study Brew" };
  const details = getDict("pt-BR").characterDetails[character.slug as keyof ReturnType<typeof getDict>["characterDetails"]] as { metaDescription?: string; bio?: string; role?: string } | undefined;
  return {
    title: `${character.name} — ${details?.role ?? character.role} | Histórias do Study Brew`,
    description: details?.metaDescription ?? details?.bio ?? character.bio,
    alternates: pageAlternates(`/stories/characters/${slug}`, "pt-BR"),
  };
}

export default async function Character({ params }: Props) {
  const { slug } = await params;
  if (!getCharacter(slug)) notFound();
  return <CharacterDetailPage locale="pt-BR" slug={slug} />;
}
