import { cookies } from "next/headers";
import { LOCALE_COOKIE } from "@/lib/i18n/config";

// The legal pages stay in English in every language. The one line that tells
// readers that is the only part we translate, for Dutch readers. Everyone else
// keeps the exact English copy.

const EN = "These pages are in English for now. Translations are coming soon.";
const NL = "Deze pagina's zijn voorlopig in het Engels. Vertalingen komen binnenkort.";

export default async function LegalNotice() {
  const cookie = (await cookies()).get(LOCALE_COOKIE)?.value;
  return (
    <p className="mb-6 text-[0.9rem] leading-[1.6] text-text-muted-2">
      {cookie === "nl" ? NL : EN}
    </p>
  );
}
