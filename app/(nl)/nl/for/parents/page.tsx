import type { Metadata } from "next";
import AudiencePage from "@/components/pages/AudiencePage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("nl").audiencePages.parents;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/for/parents", "nl"),
};

export default function ParentsPage() {
  return <AudiencePage locale="nl" slug="parents" />;
}
