// Echo Room (B2 talk show, no characters) on studybrew.co/topics/echo-room.
//
// Episodes are published from Study Brew Studio into the app (studio_stories,
// show "Echo Room"). The site only reads them through the app's public API:
//   GET https://app.studybrew.co/api/public/stories?show=echo-room
//     → { stories: [{ slug, title, teaser, level, published_at, audio_seconds, show: "echo-room" }] }
//   GET https://app.studybrew.co/api/public/stories/[slug] → PublicStory with show.slug "echo-room"
// Only items the API marks as Echo Room are used, so until the app serves
// them the list is empty ("First episodes coming soon") and episode pages 404.
// Nothing here reads the `posts` table, so Echo Room never shows on /stories.

import { getPublicStory, type PublicStory } from "./public-story";
import { APP_STORIES_TAG } from "./app-stories-cache";

export const ECHO_ROOM_SLUG = "echo-room";
export const ECHO_ROOM_NAME = "Echo Room";
export const ECHO_ROOM_LEVEL = "B2";
export const ECHO_ROOM_COLOR = "#F0997B";

const LIST_URL = `https://app.studybrew.co/api/public/stories?show=${ECHO_ROOM_SLUG}`;

export interface EchoRoomEpisode {
  slug: string;
  title: string;
  teaser: string;
  publishedAt: string | null;
  /** Whole minutes from the MP3's length; null when unknown. */
  minutes: number | null;
}

type ApiItem = {
  slug?: unknown;
  title?: unknown;
  teaser?: unknown;
  published_at?: unknown;
  audio_seconds?: unknown;
  show?: unknown;
};

function isEchoRoom(show: unknown): boolean {
  if (typeof show === "string") return show === ECHO_ROOM_SLUG || show === ECHO_ROOM_NAME;
  if (show && typeof show === "object" && "slug" in show) return (show as { slug: unknown }).slug === ECHO_ROOM_SLUG;
  return false;
}

/** Published Echo Room episodes, newest first. Empty when the API has none or can't be reached. */
export async function getEchoRoomEpisodes(opts: { revalidate?: number } = {}): Promise<EchoRoomEpisode[]> {
  try {
    const res = await fetch(LIST_URL, { next: { revalidate: opts.revalidate ?? 300, tags: [APP_STORIES_TAG] } });
    if (!res.ok) {
      console.warn(`[echo-room] ${LIST_URL} → ${res.status}`);
      return [];
    }
    const data = (await res.json()) as { stories?: ApiItem[] };
    const items = Array.isArray(data?.stories) ? data.stories : [];
    return items
      .filter((s) => isEchoRoom(s.show) && typeof s.slug === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s.slug) && typeof s.title === "string")
      .map((s) => ({
        slug: s.slug as string,
        title: s.title as string,
        teaser: typeof s.teaser === "string" ? s.teaser.trim() : "",
        publishedAt: typeof s.published_at === "string" ? s.published_at : null,
        minutes:
          typeof s.audio_seconds === "number" && s.audio_seconds > 0 ? Math.max(1, Math.round(s.audio_seconds / 60)) : null,
      }))
      .sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
  } catch (error) {
    console.warn(`[echo-room] ${LIST_URL} failed:`, error);
    return [];
  }
}

/** One Echo Room episode, or null when the API doesn't have it as Echo Room. */
export async function getEchoRoomEpisode(slug: string): Promise<PublicStory | null> {
  const story = await getPublicStory(slug);
  return story && story.show?.slug === ECHO_ROOM_SLUG ? story : null;
}

/** "14 Dec 2026" in the page's language (Taipei time, like the publish date). */
export function episodeDate(iso: string | null, locale: string): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (isNaN(d.getTime())) return null;
  const tag = locale === "en" ? "en-GB" : locale;
  return d.toLocaleDateString(tag, { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Taipei" });
}
