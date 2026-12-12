import type { Metadata } from "next";
import PricingPage from "@/components/pages/PricingPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

// Dutch pricing page (English: app/(en)/pricing/page.tsx).
export const dynamic = "force-dynamic";

const t = getDict("nl").pricing;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/pricing", "nl"),
};

export default function Pricing() {
  return <PricingPage locale="nl" />;
}
