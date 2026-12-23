import type { Metadata } from "next";
import StoryValleyHubPage from "@/components/pages/StoryValleyHubPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("es").storyValleyHub;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/stories/story-valley", "es"),
};

export default async function StoryValley({
  searchParams,
}: {
  searchParams: Promise<{ character?: string; page?: string }>;
}) {
  const params = await searchParams;
  return <StoryValleyHubPage locale="es" character={params.character} page={params.page} />;
}
