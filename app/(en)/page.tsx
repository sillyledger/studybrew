import type { Metadata } from "next";
import HomePage from "@/components/pages/HomePage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

// The Plus price depends on the visitor's country (same as /pricing), so
// render per request.
export const dynamic = "force-dynamic";

const t = getDict("en").home;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/"),
};

export default function Home() {
  return <HomePage locale="en" />;
}
