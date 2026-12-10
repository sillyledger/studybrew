import type { Metadata } from "next";
import { cache } from "react";
import { notFound } from "next/navigation";
import LegacyStoryValley from "@/components/story/LegacyStoryValley";
import StoryValleyEpisodePage from "@/components/pages/StoryValleyEpisodePage";
import { getPublicStory, STORY_VALLEY_SHOW } from "@/lib/public-story";
import { createClient } from "@/lib/supabase";
import { storyValleyStaticParams } from "@/lib/story-page-data";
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

function shortLine(text: string | null | undefined): string | undefined {
  const t = (text ?? "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
  if (!t) return undefined;
  if (t.length < 160) return t;
  const cut = t.slice(0, 157);
  return `${cut.slice(0, cut.lastIndexOf(" ") > 80 ? cut.lastIndexOf(" ") : 157)}…`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const episode = await getEpisode(slug);
  if (!episode) return { title: "Story Not Found | Study Brew" };

  const { story, post } = episode;
  const name = story?.title ?? post?.title ?? "";
  const title = post?.seo_title || `${name} | Story Valley | Study Brew`;
  const description =
    shortLine(post?.seo_description) ??
    shortLine(story?.teaser) ??
    shortLine(story?.body.find((b) => b.type === "paragraph")?.text) ??
    shortLine(post?.content) ??
    "A simple A1-A2 English story for kids, read aloud by a non-native speaker. No AI voices.";

  return {
    title,
    description,
    alternates: pageAlternates(`/stories/story-valley/${slug}`),
    openGraph: {
      title,
      description,
      url: `https://studybrew.co/stories/story-valley/${slug}`,
      siteName: "Study Brew",
      type: "article",
      locale: "en_US",
    },
  };
}

export default async function StoryValleyEpisode({ params }: Props) {
  const { slug } = await params;
  const episode = await getEpisode(slug);
  if (!episode) notFound();
  if (!episode.story) return <LegacyStoryValley slug={slug} />;
  return <StoryValleyEpisodePage locale="en" story={episode.story} />;
}
