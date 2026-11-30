import type { Metadata } from "next";
import Nav from "@/components/Nav";

// 404 for /stories/[slug] and /stories/story-valley/[slug]: shown when a story
// is in neither the app's public API nor (for Story Valley) the site's posts.
// Plain <a> links: leaving Story Valley is always a full page load.
export const metadata: Metadata = {
  title: "Story Not Found | Study Brew",
  robots: { index: false },
};

export default function StoryNotFound() {
  return (
    <main className="flex flex-1 flex-col">
      <Nav />
      <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-24 text-center">
        <h1 className="text-3xl font-bold">Story not found</h1>
        <p className="max-w-md text-text-muted">This story isn&apos;t here, or it has moved.</p>
        <a
          href="/stories"
          className="border-b border-teal-dim pb-0.5 text-sm font-medium text-teal"
        >
          Browse all stories →
        </a>
      </div>
    </main>
  );
}
