import type { Metadata } from "next";
import BetaPage from "@/components/pages/BetaPage";
import { getDict } from "@/lib/i18n";

const t = getDict("fr").beta;

export const metadata: Metadata = {
  title: t.title,
  description: t.description,
  robots: { index: false, follow: false },
  openGraph: {
    title: t.title,
    description: t.description,
    url: "https://studybrew.co/fr/beta",
    siteName: "Study Brew",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: t.title,
    description: t.description,
  },
};

export default function Page() {
  return <BetaPage locale="fr" />;
}
