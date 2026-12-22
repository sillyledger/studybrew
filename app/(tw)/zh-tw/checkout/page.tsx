import type { Metadata } from "next";
import CheckoutPage from "@/components/pages/CheckoutPage";
import { getDict } from "@/lib/i18n";

// Traditional Chinese checkout (English: app/(en)/checkout/page.tsx). Paddle's checkout
// opens in Traditional Chinese (zh-TW). Not in the sitemap.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: getDict("zh-TW").checkout.metaTitle,
  robots: { index: false, follow: false },
};

export default function Checkout({
  searchParams,
}: {
  searchParams: Promise<{ t?: string | string[] }>;
}) {
  return <CheckoutPage locale="zh-TW" searchParams={searchParams} />;
}
