import type { Metadata } from "next";
import AudiencePage from "@/components/pages/AudiencePage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("zh-TW").audiencePages.tutors;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/for/tutors", "zh-TW"),
};

export default function TutorsPage() {
  return <AudiencePage locale="zh-TW" slug="tutors" />;
}
