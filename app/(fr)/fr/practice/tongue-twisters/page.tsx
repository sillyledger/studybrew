import type { Metadata } from "next";
import TongueTwistersPage from "@/components/pages/TongueTwistersPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

const t = getDict("fr").practice.tongueTwisters;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/practice/tongue-twisters", "fr"),
};

export default function Page() {
  return <TongueTwistersPage locale="fr" />;
}
