import type { Metadata } from "next";
import AudiencePage from "@/components/pages/AudiencePage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("nl").audiencePages.learners;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/for/learners", "nl"),
};

export default function LearnersPage() {
  return <AudiencePage locale="nl" slug="learners" />;
}
