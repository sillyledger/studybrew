import { getStoryList, STORY_SHOWS } from "@/lib/stories-list";
import type { PublicStory } from "@/lib/public-story";
import type { MoreItem } from "@/components/story/StoryParts";
import { localizeHref, type Locale } from "@/lib/i18n/config";

/** All regular story URLs (Story Valley has its own route). */
export async function storyStaticParams() {
  const list = await getStoryList();
  return list.filter((s) => !s.isStoryValley).map((s) => ({ slug: s.slug }));
}

/** Three more stories: same character, or same show for one-off stories. */
export async function moreStories(
  story: PublicStory,
  pageSlug: string,
  characterSlug: string | null,
  locale: Locale = "en"
): Promise<MoreItem[]> {
  const list = await getStoryList();
  return list
    .filter((s) => !s.isStoryValley && s.slug !== story.slug && s.slug !== pageSlug)
    .filter((s) => (characterSlug ? s.characterKeys.includes(characterSlug) : s.show === story.show.slug))
    .slice(0, 3)
    .map((s) => ({
      key: s.id,
      href: localizeHref(locale, s.href),
      title: s.title,
      showName: STORY_SHOWS[s.show].name,
      showColor: STORY_SHOWS[s.show].color,
      level: STORY_SHOWS[s.show].level,
      minutes: s.minutes,
      avatarName: s.character?.name ?? s.title,
      avatarSrc: s.character?.avatar ?? null,
      oneOff: !s.character,
    }));
}

/** All Story Valley episode URLs. */
export async function storyValleyStaticParams() {
  const list = await getStoryList();
  return list.filter((s) => s.isStoryValley).map((s) => ({ slug: s.slug }));
}
