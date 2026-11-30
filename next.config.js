/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Flashcards are English-only now: the old language pages go to the deck shelf.
      { source: "/flashcards/english", destination: "/flashcards", permanent: true },
      { source: "/flashcards/traditional-chinese", destination: "/flashcards", permanent: true },
      // The Study Brew character Mei was renamed Chloe.
      { source: "/stories/characters/mei", destination: "/stories/characters/chloe", permanent: true },
      // The app is live: /app goes straight to it (same URL as APP_URL in lib/site.ts).
      { source: "/app", destination: "https://app.studybrew.co", permanent: true },
    ];
  },
};

module.exports = nextConfig;
