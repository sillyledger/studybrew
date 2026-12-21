import type { Metadata } from "next";
import HelpHubPage from "@/components/pages/HelpHubPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("de").help.hub;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/help", "de"),
};

export default function HelpPage() {
  return <HelpHubPage locale="de" />;
}
