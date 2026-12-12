import type { Metadata } from "next";
import CharactersPage from "@/components/pages/CharactersPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("nl").charactersPage;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/stories/characters", "nl"),
};

export default function Characters() {
  return <CharactersPage locale="nl" />;
}
