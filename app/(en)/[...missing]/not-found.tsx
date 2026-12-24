// Next's own default 404 component (the one every page got before the site had
// two root layouts), so English 404s keep the same text and look. It is
// imported from Next's internals on purpose: if a Next upgrade moves it, the
// build fails here, and the fix is to import the new path.
import type { Metadata } from "next";
import { notFoundMetadata } from "@/lib/i18n/metadata";
// Next 15.5 moved this file into "builtin"; the old path no longer exists.
import NotFoundError from "next/dist/client/components/builtin/not-found";

export const metadata: Metadata = notFoundMetadata("en");

// The 404 page for every English URL that doesn't exist (shown by the catch-all
// page next to this file). It renders inside the English layout, as before.
export default function NotFound() {
  return <NotFoundError />;
}
