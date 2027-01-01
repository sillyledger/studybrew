import Analytics from "@/components/Analytics";
import CookieConsent from "@/components/CookieConsent";
import Footer from "@/components/Footer";
import { LocaleProvider } from "@/components/LocaleProvider";
import { dmSans } from "@/lib/fonts";
import { getDict } from "@/lib/i18n";
import { rootMetadata } from "@/lib/i18n/metadata";
import "../globals.css";

// One of two root layouts: this one is every English page, (zh)/layout.tsx is
// everything under /zh. They differ in <html lang>, the share-preview locale
// and the language the nav and footer speak.
export const metadata = rootMetadata("en");

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const t = getDict("en");
  return (
    <html lang="en" className={dmSans.variable}>
      <body
        className="flex min-h-screen flex-col overflow-x-clip"
      >
        <Analytics />
        <CookieConsent locale="en" />
        <LocaleProvider locale="en" nav={t.nav} menu={t.menu} previews={t.previews} tutorPicture={t.pictureLabels.tutor}>
          {children}
          <Footer locale="en" />
        </LocaleProvider>
      </body>
    </html>
  );
}
