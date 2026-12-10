import type { MetadataRoute } from "next";
import { createClient } from "@/lib/supabase";
import { findPublicStory } from "@/lib/public-story";
import { characters } from "@/lib/characters";
import { CATEGORIES } from "@/app/(en)/flashcards/english/data";
import { PRODUCT_ITEMS, AUDIENCE_ITEMS } from "@/lib/site-menus";
import { HELP_ARTICLES, HELP_TOPICS, helpArticleHref, helpTopicHref } from "@/lib/help";
import { ZH_INDEXED_PAGES, zhPath } from "@/lib/i18n/config";

export const revalidate = 3600;

const BASE_URL = "https://studybrew.co";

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
    { url: `${BASE_URL}/stories/characters`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE_URL}/stories/story-valley`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE_URL}/practice`, changeFrequency: "weekly", priority: 0.8 },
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

  // Pages that also exist in Chinese: each side lists both versions (hreflang),
  // and the /zh version gets its own entry.
  const zhRoutes: MetadataRoute.Sitemap = [];
  const localizedStaticRoutes = staticRoutes.map((route) => {
    const path = route.url.slice(BASE_URL.length) || "/";
    if (!ZH_INDEXED_PAGES.includes(path)) return route;
    const alternates = {
      languages: {
        en: `${BASE_URL}${path}`,
        "zh-CN": `${BASE_URL}${zhPath(path)}`,
        "x-default": `${BASE_URL}${path}`,
      },
    };
    zhRoutes.push({ ...route, url: `${BASE_URL}${zhPath(path)}`, alternates });
    return { ...route, alternates };
  });

  const helpZhRoutes: MetadataRoute.Sitemap = [];
  const localizedHelpRoutes: MetadataRoute.Sitemap = (
    [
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
    ] satisfies MetadataRoute.Sitemap
  ).map((route) => {
    const path = route.url.slice(BASE_URL.length);
    const alternates = {
      languages: {
        en: `${BASE_URL}${path}`,
        "zh-CN": `${BASE_URL}${zhPath(path)}`,
        "x-default": `${BASE_URL}${path}`,
      },
    };
    helpZhRoutes.push({ ...route, url: `${BASE_URL}${zhPath(path)}`, alternates });
    return { ...route, alternates };
  });

  const deckZhRoutes: MetadataRoute.Sitemap = [];
  const localizedDeckRoutes: MetadataRoute.Sitemap = CATEGORIES.filter(
    (cat) => cat.available && (cat.cards?.length ?? 0) > 0
  ).map((cat) => {
    const path = `/flashcards/english/${cat.slug}`;
    const alternates = {
      languages: {
        en: `${BASE_URL}${path}`,
        "zh-CN": `${BASE_URL}${zhPath(path)}`,
        "x-default": `${BASE_URL}${path}`,
      },
    };
    deckZhRoutes.push({
      url: `${BASE_URL}${zhPath(path)}`,
      changeFrequency: "monthly",
      priority: 0.5,
      alternates,
    });
    return {
      url: `${BASE_URL}${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      alternates,
    };
  });

  const characterZhRoutes: MetadataRoute.Sitemap = [];
  const localizedCharacterRoutes = characters.map((char) => {
    const path = `/stories/characters/${char.slug}`;
    const alternates = {
      languages: {
        en: `${BASE_URL}${path}`,
        "zh-CN": `${BASE_URL}${zhPath(path)}`,
        "x-default": `${BASE_URL}${path}`,
      },
    };
    characterZhRoutes.push({
      url: `${BASE_URL}${zhPath(path)}`,
      changeFrequency: "monthly",
      priority: 0.4,
      alternates,
    });
    return {
      url: `${BASE_URL}${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.4,
      alternates,
    };
  });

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

  const storyZhRoutes: MetadataRoute.Sitemap = [];
  const localizedStoryRoutes = storyRoutes.map((route) => {
    const path = route.url.slice(BASE_URL.length);
    const alternates = {
      languages: {
        en: `${BASE_URL}${path}`,
        "zh-CN": `${BASE_URL}${zhPath(path)}`,
        "x-default": `${BASE_URL}${path}`,
      },
    };
    storyZhRoutes.push({ ...route, url: `${BASE_URL}${zhPath(path)}`, alternates });
    return { ...route, alternates };
  });

  const valleyZhRoutes: MetadataRoute.Sitemap = [];
  const localizedValleyRoutes = storyValleyRoutes.map((route) => {
    const path = route.url.slice(BASE_URL.length);
    const alternates = {
      languages: {
        en: `${BASE_URL}${path}`,
        "zh-CN": `${BASE_URL}${zhPath(path)}`,
        "x-default": `${BASE_URL}${path}`,
      },
    };
    valleyZhRoutes.push({ ...route, url: `${BASE_URL}${zhPath(path)}`, alternates });
    return { ...route, alternates };
  });

  return [...localizedStaticRoutes, ...zhRoutes, ...localizedHelpRoutes, ...helpZhRoutes, ...localizedDeckRoutes, ...deckZhRoutes, ...localizedCharacterRoutes, ...characterZhRoutes, ...localizedStoryRoutes, ...storyZhRoutes, ...localizedValleyRoutes, ...valleyZhRoutes];
}
