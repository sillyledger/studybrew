import CookieCard from "@/components/CookieCard";
import { getDict, type Locale } from "@/lib/i18n";

/** The cookie banner and settings in the page's language (one line in every root layout). */
export default function CookieConsent({ locale }: { locale: Locale }) {
  return <CookieCard t={getDict(locale).consent} />;
}
