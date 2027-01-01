// Which pages are for kids. Google Analytics must be completely off on them, in
// every language, and every link into or out of them is a full page load, so
// Google's script is never still in memory there. Used by components/Analytics.tsx,
// components/SiteLink.tsx and components/StoriesBrowser.tsx. The no-referrer
// headers in next.config.js cover the same pages (tests/kids.test.mjs checks it).
//
// Pure functions only: safe in client components. The .ts endings let the tests
// load this file with plain Node.
import { stripLocale } from "./i18n/config.ts";
import { storyValleyCast } from "./story-valley.ts";

const isCastMember = (slug: string) => storyValleyCast.some((c) => c.slug === slug.trim().toLowerCase());

/** Path without its language prefix and trailing slashes: "/nl/stories/" -> "/stories". */
function barePath(pathname: string): string {
  return stripLocale(pathname.replace(/\/+$/, "") || "/");
}

/** Story Valley, the parents page and Story Valley character pages, in any language. */
export function isKidsPath(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  const path = barePath(pathname);
  if (path === "/for/parents") return true;
  if (path === "/stories/story-valley" || path.startsWith("/stories/story-valley/")) return true;
  const [, character] = path.match(/^\/stories\/characters\/([^/]+)(?:\/|$)/) ?? [];
  return character !== undefined && isCastMember(character);
}

/** /stories in any language: the one page that can show kids stories through its filters. */
export function isStoriesHub(pathname: string | null | undefined): boolean {
  return Boolean(pathname) && barePath(pathname!) === "/stories";
}

/** True when a /stories query string filters on Story Valley. A1-A2 counts:
    only Story Valley stories have that level (toStoryItem in stories-list.ts). */
export function isKidsFilter(search: string): boolean {
  const p = new URLSearchParams(search);
  return (
    p.getAll("show").includes("story-valley") ||
    p.getAll("level").includes("a1-a2") ||
    p.getAll("character").some(isCastMember)
  );
}

/** True when a /stories query string has search text (?q=), which Google must never see. */
export function hasSearchText(search: string): boolean {
  return new URLSearchParams(search).getAll("q").some(Boolean);
}

/** isKidsPath for a whole internal link, including the /stories filters. */
export function isKidsHref(href: string): boolean {
  const { pathname, search } = new URL(href, "https://studybrew.co");
  return isKidsPath(pathname) || (isStoriesHub(pathname) && isKidsFilter(search));
}
