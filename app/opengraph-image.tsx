import { ogImage, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og";

// Default share image for every page without its own.
export const alt = "Study Brew: a note-taking app for English learners.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogImage({ headline: "A note-taking app for English learners." });
}
