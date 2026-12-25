// Prices for the whole site. Change amounts here; each page picks the
// currency from the visitor's country (x-vercel-ip-country).
// Plus is a yearly subscription; `monthly` is only the "about … a month" hint.

import type { Locale } from "@/lib/i18n/config";

/** Words a free account can save. Used by /pricing and /demo. */
export const FREE_WORD_LIMIT = 100;

export type CurrencyCode = "USD" | "CNY" | "TWD";

export type Pricing = {
  code: CurrencyCode;
  symbol: string;
  free: string;
  plusYearly: string;
  plusMonthly: string;
};

export const PRICING: Record<CurrencyCode, Pricing> = {
  USD: { code: "USD", symbol: "$", free: "0", plusYearly: "19", plusMonthly: "1.58" },
  CNY: { code: "CNY", symbol: "¥", free: "0", plusYearly: "98", plusMonthly: "8" },
  TWD: { code: "TWD", symbol: "NT$", free: "0", plusYearly: "449", plusMonthly: "37" },
};

/** Countries that see a local currency. Everyone else sees USD. */
const COUNTRY_CURRENCY: Record<string, CurrencyCode> = {
  CN: "CNY",
  TW: "TWD",
};

export function pricingForCountry(country: string | null | undefined, locale?: Locale): Pricing {
  const code = (country && COUNTRY_CURRENCY[country.toUpperCase()]) || "USD";
  // Brazil writes its own real as "R$", so "$" alone is unclear there: Portuguese pages say "US$", with a decimal comma.
  if (code === "USD" && locale === "pt-BR") return { ...PRICING.USD, symbol: "US$", plusMonthly: PRICING.USD.plusMonthly.replace(".", ",") };
  return PRICING[code];
}

/** An amount with its currency, e.g. "NT$449". */
export function money(price: Pricing, amount: "free" | "plusYearly" | "plusMonthly"): string {
  return `${price.symbol}${price[amount]}`;
}

/**
 * Fills the price placeholders anywhere in a piece of dictionary text, so no
 * page text holds a fixed price: {plusYearly} and {plusMonthly} are in the
 * visitor's currency, {cnyYearly} is always the yuan price (mainland China).
 */
export function fillPrices<T>(value: T, price: Pricing): T {
  if (typeof value === "string") {
    return value
      .replaceAll("{plusYearly}", money(price, "plusYearly"))
      .replaceAll("{plusMonthly}", money(price, "plusMonthly"))
      .replaceAll("{cnyYearly}", money(PRICING.CNY, "plusYearly")) as T;
  }
  if (Array.isArray(value)) return value.map((v) => fillPrices(v, price)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fillPrices(v, price)])) as T;
  }
  return value;
}

/** True when text needs the visitor's currency, so the page must render per request. */
export function hasLocalPrice(value: unknown): boolean {
  return /\{plus(?:Yearly|Monthly)\}/.test(JSON.stringify(value));
}
