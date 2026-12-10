import type { Metadata } from "next";
import PracticePage from "@/components/pages/PracticePage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("en").practice.hub;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/practice"),
};

export default function Page() {
  return <PracticePage locale="en" />;
}
