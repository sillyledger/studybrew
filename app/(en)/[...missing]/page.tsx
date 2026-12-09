import { notFound } from "next/navigation";

// With two root layouts, a URL that matches no route would get a bare 404 page
// without the site layout. This catch-all sends those URLs to the not-found.tsx
// next to it (inside the English layout) instead, so English 404s look exactly as they did before. It only ever
// matches URLs that nothing else matches.
export default function Missing() {
  notFound();
}
