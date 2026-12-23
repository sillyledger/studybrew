import type { Metadata } from "next";
import AudiencePage from "@/components/pages/AudiencePage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("ja").audiencePages.students;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/for/students", "ja"),
};

export default function StudentsPage() {
  return <AudiencePage locale="ja" slug="students" />;
}
