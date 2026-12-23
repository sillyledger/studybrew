import type { Metadata } from "next";
import AudiencePage from "@/components/pages/AudiencePage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("es").audiencePages.learners;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/for/learners", "es"),
};

export default function LearnersPage() {
  return <AudiencePage locale="es" slug="learners" />;
}
