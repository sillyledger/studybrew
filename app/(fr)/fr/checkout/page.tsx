import type { Metadata } from "next";
import CheckoutPage from "@/components/pages/CheckoutPage";
import { getDict } from "@/lib/i18n";

// French checkout (English: app/(en)/checkout/page.tsx). Paddle's checkout
// opens in French (fr). Not in the sitemap.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: getDict("fr").checkout.metaTitle,
  robots: { index: false, follow: false },
};

export default function Checkout({
  searchParams,
}: {
  searchParams: Promise<{ t?: string | string[] }>;
}) {
  return <CheckoutPage locale="fr" searchParams={searchParams} />;
}
