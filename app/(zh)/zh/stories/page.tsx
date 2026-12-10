import type { Metadata } from "next";
import StoriesHubPage from "@/components/pages/StoriesHubPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

export const revalidate = 60;

const t = getDict("zh-CN").storiesHub;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/stories", "zh-CN"),
};

export default function Stories() {
  return <StoriesHubPage locale="zh-CN" />;
}
