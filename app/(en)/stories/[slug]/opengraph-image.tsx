import { createClient } from "@/lib/supabase";
import { findPublicStory } from "@/lib/public-story";
import { STORY_SHOWS } from "@/lib/stories-list";
import { ogImage, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og";

// Share image for a Study Brew or Story Brew story: its title and show.
export const revalidate = 300;
export const alt = "A short English story on Study Brew";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

/** Title of the site's own posts row, the same fallback the page uses. */
async function postTitle(slug: string) {
  const { data } = await createClient()
    .from("posts")
    .select("title")
    .eq("slug", slug)
    .eq("target_site", "studybrew.co")
    .eq("status", "published")
    .maybeSingle<{ title: string }>();
  return data?.title ?? null;
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = await findPublicStory(slug, () => postTitle(slug)).catch(() => null);
  const title = story?.title ?? (await postTitle(slug).catch(() => null)) ?? "Short English stories";
  const show =
    story?.show.slug === "story-brew" ? STORY_SHOWS["story-brew"].name : STORY_SHOWS["study-brew"].name;
  return ogImage({ headline: title, kicker: show });
}
