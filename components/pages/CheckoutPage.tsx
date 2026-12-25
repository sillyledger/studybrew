import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Nav from "@/components/Nav";
import CheckoutClient from "@/components/pages/CheckoutClient";
import { APP_UPGRADE_URL } from "@/lib/site";
import { fillPrices, PRICING } from "@/lib/pricing";
import { getDict, localizeHref, type Locale } from "@/lib/i18n";

/** Paddle's code for each of our languages (its docs: Paddle.Checkout.open, settings.locale). */
const PADDLE_LOCALE: Record<Locale, string> = {
  en: "en",
  "zh-CN": "zh-Hans",
  "zh-TW": "zh-TW",
  nl: "nl",
  de: "de",
  fr: "fr",
  ko: "ko",
  ja: "ja",
  es: "es",
  "pt-BR": "pt-BR",
};

// The checkout page body, shared by /checkout and its /zh, /zh-tw, /nl, /de, /fr, /ko, /ja, /es and /pt-br
// versions. The page and Paddle's own window are in the same language.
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
  const text = fillPrices(getDict(locale).checkout, PRICING.CNY);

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
          text={text}
          paddleLocale={PADDLE_LOCALE[locale]}
          pricingHref={localizeHref(locale, "/pricing")}
        />
      </div>
    </main>
  );
}
