import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Nav from "@/components/Nav";
import CheckoutClient from "@/components/pages/CheckoutClient";
import { APP_UPGRADE_URL } from "@/lib/site";
import { getDict, localizeHref, type Locale } from "@/lib/i18n";

// The checkout page body, shared by /checkout (English) and /zh/checkout
// (Chinese: the page and Paddle's own checkout speak Simplified Chinese).
// The app sends users here as /checkout?t=<token>. Paddle.js loads only on
// this page. Mainland China (CN) gets a choice of prices; everyone else goes
// straight into the yearly checkout.
export default async function CheckoutPage({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: Promise<{ t?: string | string[] }>;
}) {
  const { t } = await searchParams;
  const token = (Array.isArray(t) ? t[0] : t)?.trim();
  if (!token) redirect(APP_UPGRADE_URL);

  const country = (await headers()).get("x-vercel-ip-country")?.toUpperCase();
  const text = getDict(locale).checkout;

  return (
    <main className="flex flex-1 flex-col">
      <Nav />
      <div className="mx-auto w-full max-w-[560px] px-6 py-20 text-center md:py-24">
        <div className="inline-flex rounded-full bg-teal-tint px-3 py-1.5 font-medium text-[0.7rem] text-teal">
          {text.plusBadge}
        </div>
        <CheckoutClient
          token={token}
          clientToken={process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN ?? ""}
          mainlandChina={country === "CN"}
          text={locale === "en" ? undefined : text}
          paddleLocale={locale === "zh-CN" ? "zh-Hans" : locale === "zh-TW" ? "zh-Hant" : undefined}
          pricingHref={localizeHref(locale, "/pricing")}
        />
      </div>
    </main>
  );
}
