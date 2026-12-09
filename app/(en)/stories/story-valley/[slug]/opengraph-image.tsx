import { createClient } from "@/lib/supabase";
import { getPublicStory, STORY_VALLEY_SHOW } from "@/lib/public-story";
import { STORY_SHOWS } from "@/lib/stories-list";
import { ogImage, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og";

// Share image for a Story Valley episode: its title and the show name.
export const revalidate = 300;
export const alt = "A Story Valley for Kids story on Study Brew";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const api = await getPublicStory(slug).catch(() => null);
  let title = api && api.show.slug === STORY_VALLEY_SHOW ? api.title : null;
  if (!title) {
    const { data } = await createClient()
      .from("posts")
      .select("title")
      .eq("slug", slug)
      .eq("target_site", "storyvalley.co")
      .eq("status", "published")
      .maybeSingle<{ title: string }>();
    title = data?.title ?? "Easy English stories for kids";
  }
  return ogImage({ headline: title, kicker: STORY_SHOWS["story-valley"].name });
}
