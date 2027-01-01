/** Old /stories/<slug> category pages and the /stories filter they now open. */
const OLD_CATEGORY_PAGES = [
  { slug: "daily-life", query: "category=daily-life" },
  { slug: "travel", query: "category=travel" },
  { slug: "career", query: "category=career" },
  // Bedtime stories are Story Brew's, so open that show too.
  { slug: "bedtime", query: "show=story-brew&category=bedtime" },
  { slug: "fantasy", query: "category=fantasy" },
];

/** Kids pages in every language (":locale?" is any prefix), the same pages as
    lib/kids.ts: tests/kids.test.mjs checks that the two agree. */
const KIDS_CAST = "sara|lucy|tom|ben";
const KIDS_PAGES = [
  { source: "/:locale?/for/parents" },
  { source: "/:locale?/stories/story-valley/:path*" },
  { source: `/:locale?/stories/characters/:slug(${KIDS_CAST})` },
  { source: "/:locale?/stories", has: [{ type: "query", key: "show", value: "story-valley" }] },
  { source: "/:locale?/stories", has: [{ type: "query", key: "level", value: "a1-a2" }] },
  { source: "/:locale?/stories", has: [{ type: "query", key: "character", value: `(?:${KIDS_CAST})` }] },
];
/** /stories with search text: not a kids page, but Google must not see the text. */
const SEARCH_PAGE = { source: "/:locale?/stories", has: [{ type: "query", key: "q" }] };

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep the title, description, canonical and hreflang in <head> for everyone.
  // Next 15.5 otherwise streams them into <body> on dynamic pages, for browsers
  // and Googlebot alike.
  htmlLimitedBots: /.*/,
  // Share images (lib/og.tsx) read fonts and SVGs from disk: ship them with
  // those routes.
  outputFileTracingIncludes: {
    "/**/opengraph-image": [
      "./assets/fonts/*.ttf",
      "./public/studybrew-logo.svg",
      "./public/characters/*.svg",
    ],
  },
  // The three dynamic share-image routes (app/(en)/stories/**/opengraph-image.tsx)
  // sit inside the (en) route group, and Next adds a hash to the URL of every
  // metadata route inside a group (e.g. opengraph-image-1b052j). The pages link
  // to the new URL, but share previews that were cached before keep asking for
  // the old one, so serve it too. If a group is ever renamed, the hashes change:
  // copy the new ones from the `next build` route table.
  async rewrites() {
    return [
      { source: "/stories/:slug/opengraph-image", destination: "/stories/:slug/opengraph-image-1b052j" },
      {
        source: "/stories/characters/:slug/opengraph-image",
        destination: "/stories/characters/:slug/opengraph-image-18pzvv",
      },
      {
        source: "/stories/story-valley/:slug/opengraph-image",
        destination: "/stories/story-valley/:slug/opengraph-image-1xiuag",
      },
    ];
  },
  // The page after a kids page or a search must not be able to tell Google where the visitor came from.
  async headers() {
    return [...KIDS_PAGES, SEARCH_PAGE].map((page) => ({
      ...page,
      headers: [{ key: "Referrer-Policy", value: "no-referrer" }],
    }));
  },
  async redirects() {
    return [
      // Flashcards are English-only now: the old language pages go to the deck shelf.
      { source: "/flashcards/english", destination: "/flashcards", permanent: true },
      { source: "/flashcards/traditional-chinese", destination: "/flashcards", permanent: true },
      // The Study Brew character Mei was renamed Chloe.
      { source: "/stories/characters/mei", destination: "/stories/characters/chloe", permanent: true },
      // The app is live: /app goes straight to it (same URL as APP_URL in lib/site.ts).
      { source: "/app", destination: "https://app.studybrew.co", permanent: true },
      // The old category pages are gone for now: send them to /stories with that
      // category filtered. Temporary (307), as category pages may come back here.
      // Any query string on the old URL is passed through.
      ...OLD_CATEGORY_PAGES.map(({ slug, query }) => ({
        source: `/stories/${slug}`,
        destination: `/stories?${query}`,
        permanent: false,
      })),
    ];
  },
};

module.exports = nextConfig;
