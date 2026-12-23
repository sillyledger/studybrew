import type { Metadata } from "next";
import { cache } from "react";
import { notFound } from "next/navigation";
import EchoRoomEpisodePage from "@/components/pages/EchoRoomEpisodePage";
import { getEchoRoomEpisode } from "@/lib/echo-room";
import { getDict, withSuffix } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

// Rendered per request, like the story pages: the app's API (CDN-cached for
// 5 minutes) is read fresh, and the page reads the visitor's country.
export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ slug: string }>;
}

const getEpisode = cache((slug: string) => getEchoRoomEpisode(slug));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const story = await getEpisode(slug);
  const t = getDict("zh-CN").echoRoomPage;
  if (!story) return { title: t.episodeNotFound };
  // The app sends the Studio teaser (the SEO description); the title gets the show name.
  return {
    title: withSuffix(story.title, t.episodeMetaSuffix),
    description: story.teaser?.trim() || t.episodeDescription,
    alternates: pageAlternates(`/topics/echo-room/${slug}`, "zh-CN"),
  };
}

export default async function EchoRoomEpisode({ params }: Props) {
  const { slug } = await params;
  const story = await getEpisode(slug);
  if (!story) notFound();
  return <EchoRoomEpisodePage locale="zh-CN" story={story} />;
}
