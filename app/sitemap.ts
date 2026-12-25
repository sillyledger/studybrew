import type { MetadataRoute } from "next";
import { createClient } from "@/lib/supabase";
import { findPublicStory } from "@/lib/public-story";
import { getEchoRoomEpisodes } from "@/lib/echo-room";
import { characters } from "@/lib/characters";
import { CATEGORIES } from "@/app/(en)/flashcards/english/data";
import { PRODUCT_ITEMS, AUDIENCE_ITEMS } from "@/lib/site-menus";
import { HELP_ARTICLES, HELP_TOPICS, helpArticleHref, helpTopicHref } from "@/lib/help";
import { DE_INDEXED_PAGES, ES_INDEXED_PAGES, FR_INDEXED_PAGES, JA_INDEXED_PAGES, KO_INDEXED_PAGES, NL_INDEXED_PAGES, PT_INDEXED_PAGES, TW_INDEXED_PAGES, ZH_INDEXED_PAGES, dePath, esPath, frPath, jaPath, koPath, nlPath, ptPath, twPath, zhPath } from "@/lib/i18n/config";

export const revalidate = 3600;

const BASE_URL = "https://studybrew.co";

/** hreflang for one path in all ten languages. */
function alternatesFor(path: string) {
  return {
    languages: {
      en: `${BASE_URL}${path}`,
      "zh-Hans": `${BASE_URL}${zhPath(path)}`,
      "zh-Hant-TW": `${BASE_URL}${twPath(path)}`,
      nl: `${BASE_URL}${nlPath(path)}`,
      de: `${BASE_URL}${dePath(path)}`,
      fr: `${BASE_URL}${frPath(path)}`,
      ko: `${BASE_URL}${koPath(path)}`,
      ja: `${BASE_URL}${jaPath(path)}`,
      es: `${BASE_URL}${esPath(path)}`,
      "pt-BR": `${BASE_URL}${ptPath(path)}`,
      "x-default": `${BASE_URL}${path}`,
    },
  };
}

type Entry = MetadataRoute.Sitemap[number];

/**
 * One path in English, Simplified, Traditional, Dutch, German, French, Korean, Japanese, Spanish and Brazilian Portuguese: up to ten entries,
 * each listing all versions. Translated entries only for indexed pages.
 */
function withChinese(entry: Entry, path: string): MetadataRoute.Sitemap {
  const hasZh = ZH_INDEXED_PAGES.includes(path);
  const hasTw = TW_INDEXED_PAGES.includes(path);
  const hasNl = NL_INDEXED_PAGES.includes(path);
  const hasDe = DE_INDEXED_PAGES.includes(path);
  const hasFr = FR_INDEXED_PAGES.includes(path);
  const hasKo = KO_INDEXED_PAGES.includes(path);
  const hasJa = JA_INDEXED_PAGES.includes(path);
  const hasEs = ES_INDEXED_PAGES.includes(path);
  const hasPt = PT_INDEXED_PAGES.includes(path);
  if (!hasZh && !hasTw && !hasNl && !hasDe && !hasFr && !hasKo && !hasJa && !hasEs && !hasPt) return [entry];

  const alternates = alternatesFor(path);
  return [
    { ...entry, alternates },
    ...(hasZh ? [{ ...entry, url: `${BASE_URL}${zhPath(path)}`, alternates }] : []),
    ...(hasTw ? [{ ...entry, url: `${BASE_URL}${twPath(path)}`, alternates }] : []),
    ...(hasNl ? [{ ...entry, url: `${BASE_URL}${nlPath(path)}`, alternates }] : []),
    ...(hasDe ? [{ ...entry, url: `${BASE_URL}${dePath(path)}`, alternates }] : []),
    ...(hasFr ? [{ ...entry, url: `${BASE_URL}${frPath(path)}`, alternates }] : []),
    ...(hasKo ? [{ ...entry, url: `${BASE_URL}${koPath(path)}`, alternates }] : []),
    ...(hasJa ? [{ ...entry, url: `${BASE_URL}${jaPath(path)}`, alternates }] : []),
    ...(hasEs ? [{ ...entry, url: `${BASE_URL}${esPath(path)}`, alternates }] : []),
    ...(hasPt ? [{ ...entry, url: `${BASE_URL}${ptPath(path)}`, alternates }] : []),
  ];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/about`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/roadmap`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${BASE_URL}/demo`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/pricing`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/contact`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE_URL}/flashcards`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/stories`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/topics`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/topics/echo-room`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE_URL}/stories/characters`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE_URL}/stories/story-valley`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE_URL}/practice`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/practice/word-game`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE_URL}/practice/tongue-twisters`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE_URL}/practice/minimal-pairs`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE_URL}/product`, changeFrequency: "monthly", priority: 0.7 },
    ...[...PRODUCT_ITEMS, ...AUDIENCE_ITEMS].map((item) => ({
      url: `${BASE_URL}${item.href}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    { url: `${BASE_URL}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${BASE_URL}/terms`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${BASE_URL}/cookies`, changeFrequency: "yearly", priority: 0.2 },
  ];

  const localizedStaticRoutes = staticRoutes.flatMap((route) =>
    withChinese(route, route.url.slice(BASE_URL.length) || "/")
  );

  // Help: every topic and live article exists in all three languages.
  const helpRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/help`, changeFrequency: "monthly" as const, priority: 0.5 },
    ...HELP_TOPICS.map((topic) => ({
      url: `${BASE_URL}${helpTopicHref(topic.slug)}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...HELP_ARTICLES.filter((a) => a.live).map((article) => ({
      url: `${BASE_URL}${helpArticleHref(article)}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
  const localizedHelpRoutes = helpRoutes.flatMap((route) =>
    withChinese(route, route.url.slice(BASE_URL.length))
  );

  // Free English decks: one page each, in all three languages.
  const localizedDeckRoutes = CATEGORIES.filter(
    (cat) => cat.available && (cat.cards?.length ?? 0) > 0
  ).flatMap((cat) =>
    withChinese(
      {
        url: `${BASE_URL}/flashcards/english/${cat.slug}`,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      },
      `/flashcards/english/${cat.slug}`
    )
  );

  const localizedCharacterRoutes = characters.flatMap((char) =>
    withChinese(
      {
        url: `${BASE_URL}/stories/characters/${char.slug}`,
        changeFrequency: "monthly" as const,
        priority: 0.4,
      },
      `/stories/characters/${char.slug}`
    )
  );

  let storyRoutes: MetadataRoute.Sitemap = [];
  let storyValleyRoutes: MetadataRoute.Sitemap = [];
  try {
    const supabase = createClient();
    const { data: stories } = await supabase
      .from("posts")
      .select("slug, title, published_at")
      .eq("target_site", "studybrew.co")
      .eq("status", "published");

    // /stories/[slug] is a 404 unless the app's API has the story, so only
    // list the ones it has. If the API seems down (none found), keep them all
    // rather than emptying the sitemap.
    const posts = stories ?? [];
    const found = await Promise.all(
      posts.map((p) => findPublicStory(p.slug, async () => p.title ?? null, { revalidate: 3600 }).then(Boolean))
    );
    const live = found.some(Boolean) ? posts.filter((_, i) => found[i]) : posts;

    storyRoutes = live.map((story) => ({
      url: `${BASE_URL}/stories/${story.slug}`,
      lastModified: story.published_at ? new Date(story.published_at) : undefined,
      changeFrequency: "monthly",
      priority: 0.6,
    }));

    const { data: episodes } = await supabase
      .from("posts")
      .select("slug")
      .eq("target_site", "storyvalley.co")
      .eq("status", "published");

    storyValleyRoutes = (episodes ?? []).map((episode) => ({
      url: `${BASE_URL}/stories/story-valley/${episode.slug}`,
      changeFrequency: "monthly",
      priority: 0.5,
    }));
  } catch {
    // If Supabase is unreachable at build time, fall back to the static
    // routes above rather than failing the whole sitemap.
  }

  // Echo Room episodes (from the app's public API; none until it serves them), in all ten languages.
  const echoRoomRoutes: MetadataRoute.Sitemap = (await getEchoRoomEpisodes({ revalidate: 3600 })).flatMap((episode) => {
    const path = `/topics/echo-room/${episode.slug}`;
    const entry = {
      lastModified: episode.publishedAt ? new Date(episode.publishedAt) : undefined,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      alternates: alternatesFor(path),
    };
    return [path, zhPath(path), twPath(path), nlPath(path), dePath(path), frPath(path), koPath(path), jaPath(path), esPath(path), ptPath(path)].map((p) => ({ ...entry, url: `${BASE_URL}${p}` }));
  });

  const localizedStoryRoutes = storyRoutes.flatMap((route) =>
    withChinese(route, route.url.slice(BASE_URL.length))
  );
  const localizedValleyRoutes = storyValleyRoutes.flatMap((route) =>
    withChinese(route, route.url.slice(BASE_URL.length))
  );

  return [
    ...localizedStaticRoutes,
    ...localizedHelpRoutes,
    ...localizedDeckRoutes,
    ...localizedCharacterRoutes,
    ...localizedStoryRoutes,
    ...localizedValleyRoutes,
    ...echoRoomRoutes,
  ];
}
