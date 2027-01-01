// Checks which pages count as kids pages (no Google Analytics). Run with: npm test
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import test from "node:test";
import { languageAlternates } from "../lib/i18n/config.ts";
import { hasSearchText, isKidsHref, isKidsPath } from "../lib/kids.ts";
import { storyValleyCast } from "../lib/story-valley.ts";

/** The path in English and every other language of the site. */
const inEveryLocale = (path) => [...new Set(Object.values(languageAlternates(path)))];

const KIDS = [
  "/stories/story-valley",
  "/stories/story-valley/sara-plays-with-tom",
  "/for/parents",
  ...storyValleyCast.map((c) => `/stories/characters/${c.slug}`),
];
const NORMAL = [
  "/", "/stories", "/pricing", "/for/learners", "/for/parents-and-more", "/stories/story-valley-news",
  "/stories/sara-plays-with-tom", "/stories/characters", "/stories/characters/luna", "/stories/characters/tommy",
];

test("kids pages are kids pages in every language, with or without a trailing slash", () => {
  assert.equal(inEveryLocale("/pricing").length, 10);
  for (const path of KIDS.flatMap(inEveryLocale)) {
    assert.equal(isKidsPath(path), true, path);
    assert.equal(isKidsPath(`${path}/`), true, `${path}/`);
  }
});

test("normal pages are not kids pages in any language", () => {
  for (const path of NORMAL.flatMap(inEveryLocale)) assert.equal(isKidsPath(path), false, path);
  for (const path of ["/zh/pricing", "/xx/for/parents", "", null, undefined]) assert.equal(isKidsPath(path), false, String(path));
});

test("/stories is a kids page only with a Story Valley filter", () => {
  for (const hub of inEveryLocale("/stories")) {
    for (const q of ["?show=story-valley", "?character=sara", "?q=x&character=Ben#stories", "?level=a1-a2"])
      assert.equal(isKidsHref(hub + q), true, hub + q);
    for (const q of ["", "?show=story-brew", "?character=luna", "?level=b1-b2", "#stories"])
      assert.equal(isKidsHref(hub + q), false, hub + q);
  }
  assert.equal(isKidsHref("/pricing?show=story-valley"), false);
  assert.equal(isKidsHref("/nl/stories/story-valley?character=Sara#episodes"), true);
});

test("search text on /stories is found, and its pages send no referrer", async () => {
  for (const q of ["?q=Sara", "?show=study-brew&q=a", "?q=&q=x", "?q=%E8%8C%B6", "?q=+"]) assert.equal(hasSearchText(q), true, q);
  for (const q of ["", "?q=", "?q", "?show=study-brew"]) assert.equal(hasSearchText(q), false, q);
  const rules = await createRequire(import.meta.url)("../next.config.js").headers();
  assert.ok(rules.some((r) => r.source === "/:locale?/stories" && r.has?.[0].key === "q"));
});

test("the no-referrer headers cover the whole Story Valley cast", async () => {
  const config = createRequire(import.meta.url)("../next.config.js");
  const rules = await config.headers();
  const cast = storyValleyCast.map((c) => c.slug).join("|");
  assert.ok(rules.some((r) => r.source.includes(`(${cast})`)));
  assert.ok(rules.some((r) => r.has?.[0].key === "character" && r.has[0].value === `(?:${cast})`));
  for (const r of rules) assert.deepEqual(r.headers, [{ key: "Referrer-Policy", value: "no-referrer" }]);
});
