import type { Metadata } from "next";
import PricingPage from "@/components/pages/PricingPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

// Japanese pricing page (English: app/(en)/pricing/page.tsx).
export const dynamic = "force-dynamic";

const t = getDict("ja").pricing;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/pricing", "ja"),
};

export default function Pricing() {
  return <PricingPage locale="ja" />;
}
