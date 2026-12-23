import type { Metadata } from "next";
import { cache } from "react";
import { notFound } from "next/navigation";
import LegacyStoryValley from "@/components/story/LegacyStoryValley";
import StoryValleyEpisodePage from "@/components/pages/StoryValleyEpisodePage";
import { getPublicStory, STORY_VALLEY_SHOW } from "@/lib/public-story";
import { createClient } from "@/lib/supabase";
import { storyValleyStaticParams } from "@/lib/story-page-data";
import { getDict, withSuffix } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

export const revalidate = 300;

export async function generateStaticParams() {
  return storyValleyStaticParams();
}

interface Props {
  params: Promise<{ slug: string }>;
}

type SitePost = { title: string; seo_title: string | null; seo_description: string | null; content: string | null };

const getEpisode = cache(async (slug: string) => {
  const [api, { data: post }] = await Promise.all([
    getPublicStory(slug),
    createClient()
      .from("posts")
      .select("title, seo_title, seo_description, content")
      .eq("slug", slug)
      .eq("target_site", "storyvalley.co")
      .eq("status", "published")
      .maybeSingle<SitePost>(),
  ]);
  const story = api && api.show.slug === STORY_VALLEY_SHOW ? api : null;
  if (!story && !post) return null;
  return { story, post: post ?? null };
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const episode = await getEpisode(slug);
  const t = getDict("zh-TW").storyValleyPage;
  if (!episode) return { title: t.notFound };

  const { story, post } = episode;
  const name = story?.title ?? post?.title ?? "";
  return {
    title: post?.seo_title ? withSuffix(post.seo_title, t.metaSuffix) : withSuffix(name, t.metaSuffix),
    description: t.defaultDescription,
    alternates: pageAlternates(`/stories/story-valley/${slug}`, "zh-TW"),
    openGraph: {
      title: withSuffix(name, t.metaSuffix),
      description: t.defaultDescription,
      url: `https://studybrew.co/zh-tw/stories/story-valley/${slug}`,
      siteName: "Study Brew",
      type: "article",
      locale: "zh_TW",
    },
  };
}

export default async function StoryValleyEpisode({ params }: Props) {
  const { slug } = await params;
  const episode = await getEpisode(slug);
  if (!episode) notFound();
  if (!episode.story) return <LegacyStoryValley slug={slug} />;
  return <StoryValleyEpisodePage locale="zh-TW" story={episode.story} />;
}
