// The rules behind the cookie banner (components/consentStore.ts and
// app/api/consent/route.ts). Google Analytics is the only optional cookie
// service. Pure functions only, so the tests can load this file directly.

/** What a visitor chose: optional analytics too, or only essential cookies. */
export type ConsentChoice = "analytics" | "essential";

export const CONSENT_COOKIE = "sb-consent";
/** Six months, then we ask again. */
export const CONSENT_MAX_AGE = 60 * 60 * 24 * 182;

// Where analytics needs a yes first: the EU, EU regions with their own country
// code, Iceland, Liechtenstein, Norway, the UK and Switzerland.
const ASK_FIRST: ReadonlySet<string> = new Set([
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL",
  "PL", "PT", "RO", "SK", "SI", "ES", "SE",
  "RE", "GP", "MQ", "GF", "YT", "MF", "AX",
  "IS", "LI", "NO", "GB", "CH",
]);

/** True for a visitor from Europe. An unknown country counts as Europe. */
export function mustAskFirst(country: string | null | undefined): boolean {
  const code = country?.trim().toUpperCase() ?? "";
  // XX and T1 (Tor) are what some networks send when they don't know.
  if (!/^[A-Z]{2}$/.test(code) || code === "XX") return true;
  return ASK_FIRST.has(code);
}

export function isConsentChoice(value: unknown): value is ConsentChoice {
  return value === "analytics" || value === "essential";
}

/** The saved choice in a cookie header or document.cookie, or null. */
export function readConsent(cookies: string | null | undefined): ConsentChoice | null {
  for (const part of (cookies ?? "").split(";")) {
    const [name, value] = part.trim().split("=");
    if (name === CONSENT_COOKIE && isConsentChoice(value)) return value;
  }
  return null;
}

/** `askFirst` is null until the country is known. Nothing runs before that. */
export function analyticsAllowed(choice: ConsentChoice | null, askFirst: boolean | null): boolean {
  return choice ? choice === "analytics" : askFirst === false;
}

/** The banner shows only in Europe, and only until there is a choice. */
export function needsBanner(choice: ConsentChoice | null, askFirst: boolean | null): boolean {
  return choice === null && askFirst === true;
}

/** Set-Cookie strings that delete Google Analytics' cookies on every domain they can be on. */
export function gaCookieDeletions(hostname: string, gaId: string): string[] {
  const parts = hostname.split(".");
  const domains = parts.map((_, i) => parts.slice(i).join(".")).filter((d) => d.includes("."));
  return ["_ga", `_ga_${gaId.replace(/^G-/, "")}`].flatMap((name) =>
    ["", ...domains.map((d) => `; domain=.${d}`)].map((domain) => `${name}=; path=/; max-age=0${domain}`),
  );
}
