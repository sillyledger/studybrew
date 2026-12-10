import type { Metadata } from "next";
import SavingWordsFromStoriesPage from "@/components/pages/help/SavingWordsFromStoriesPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("zh-CN").help.articles["saving-words-from-stories"];

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/help/stories-audio/saving-words-from-stories", "zh-CN"),
};

export default function Page() {
  return <SavingWordsFromStoriesPage locale="zh-CN" />;
}
