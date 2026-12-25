import type { Metadata } from "next";
import SavingWordsFromStoriesPage from "@/components/pages/help/SavingWordsFromStoriesPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("pt-BR").help.articles["saving-words-from-stories"];

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/help/stories-audio/saving-words-from-stories", "pt-BR"),
};

export default function Page() {
  return <SavingWordsFromStoriesPage locale="pt-BR" />;
}
