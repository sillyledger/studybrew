import type { Metadata } from "next";
import { headers } from "next/headers";
import { cache } from "react";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase";
import StoryPage from "@/components/pages/StoryPage";
import { shows } from "@/lib/shows";
import { findPublicStory, mainCharacter, STORY_VALLEY_SHOW } from "@/lib/public-story";
import { moreStories, storyStaticParams } from "@/lib/story-page-data";
import { getDict, withSuffix } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";
import { ECHO_ROOM_SLUG } from "@/lib/echo-room";

export const revalidate = 300;

export async function generateStaticParams() {
  return storyStaticParams();
}

interface Props {
  params: Promise<{ slug: string }>;
}

type SitePost = { title: string; seo_title: string | null; seo_description: string | null };

const getPost = cache(async (slug: string): Promise<SitePost | null> => {
  const { data } = await createClient()
    .from("posts")
    .select("title, seo_title, seo_description")
    .eq("slug", slug)
    .eq("target_site", "studybrew.co")
    .eq("status", "published")
    .maybeSingle<SitePost>();
  return data ?? null;
});

const getStory = cache((slug: string) =>
  findPublicStory(slug, async () => (await getPost(slug))?.title ?? null)
);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [story, post] = await Promise.all([getStory(slug), getPost(slug)]);
  const t = getDict("zh-TW").storyPage;
  if (!story) return { title: t.notFoundTitle };

  return {
    title: post?.seo_title
      ? withSuffix(post.seo_title, t.metaSuffix)
      : withSuffix(story.title, t.metaSuffix),
    description: t.defaultDescription,
    alternates: pageAlternates(`/stories/${slug}`, "zh-TW"),
  };
}

export default async function Story({ params }: Props) {
  const { slug } = await params;
  const story = await getStory(slug);
  if (!story) notFound();
  if (story.show.slug === STORY_VALLEY_SHOW) redirect(`/zh-tw/stories/story-valley/${story.slug}`);
  // Echo Room episodes live under /topics, never under /stories.
  if (story.show.slug === ECHO_ROOM_SLUG) redirect(`/zh-tw/topics/echo-room/${story.slug}`);

  const inChina = (await headers()).get("x-vercel-ip-country") === "CN";
  const show = shows.find((s) => s.id === (story.show.slug === "story-brew" ? "story" : "study"));
  const character = mainCharacter(story);
  const more = await moreStories(story, slug, character?.slug ?? null, "zh-TW");

  return (
    <StoryPage
      locale="zh-TW"
      story={story}
      character={
        character
          ? { name: character.name, avatar: character.avatar, slug: character.slug }
          : null
      }
      show={show}
      inChina={inChina}
      more={more}
    />
  );
}
