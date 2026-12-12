import type { Metadata } from "next";
import AboutPage from "@/components/pages/AboutPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("nl").about;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/about", "nl"),
};

export default function About() {
  return <AboutPage locale="nl" />;
}
