import type { Metadata } from "next";
import AudiencePage from "@/components/pages/AudiencePage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("de").audiencePages.learners;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/for/learners", "de"),
};

export default function LearnersPage() {
  return <AudiencePage locale="de" slug="learners" />;
}
