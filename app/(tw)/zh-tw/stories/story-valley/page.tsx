import type { Metadata } from "next";
import StoryValleyHubPage from "@/components/pages/StoryValleyHubPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("zh-TW").storyValleyHub;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/stories/story-valley", "zh-TW"),
};

export default async function StoryValley({
  searchParams,
}: {
  searchParams: Promise<{ character?: string; page?: string }>;
}) {
  const params = await searchParams;
  return <StoryValleyHubPage locale="zh-TW" character={params.character} page={params.page} />;
}
