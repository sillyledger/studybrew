import type { Metadata } from "next";
import ListeningToStoriesPage from "@/components/pages/help/ListeningToStoriesPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("zh-CN").help.articles["listening-to-stories"];

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/help/stories-audio/listening-to-stories", "zh-CN"),
};

export default function Page() {
  return <ListeningToStoriesPage locale="zh-CN" />;
}
