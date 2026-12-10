import type { Metadata } from "next";
import StoryValleyHubPage from "@/components/pages/StoryValleyHubPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

// Story Valley is for children and their parents, so this page has no
// analytics, no cookies and no third-party embeds or scripts:
// - components/Analytics.tsx skips this path and everything under it;
// - the nav and footer render plain <a> links here (components/SiteLink.tsx),
//   so nothing prefetches pages that run analytics;
// - "Also on" links are plain text links that open in a new tab.
// Episodes come from posts with target_site 'storyvalley.co', fetched on the
// server only. Dynamic because the character filter and paging come from
// searchParams. The page itself is components/pages/StoryValleyHubPage.tsx,
// shared with /zh/stories/story-valley.

const t = getDict("en").storyValleyHub;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/stories/story-valley"),
};

export default async function StoryValley({
  searchParams,
}: {
  searchParams: Promise<{ character?: string; page?: string }>;
}) {
  const params = await searchParams;
  return <StoryValleyHubPage locale="en" character={params.character} page={params.page} />;
}
