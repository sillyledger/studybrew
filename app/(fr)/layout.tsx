import Analytics from "@/components/Analytics";
import CookieConsent from "@/components/CookieConsent";
import Footer from "@/components/Footer";
import { LocaleProvider } from "@/components/LocaleProvider";
import { dmSans } from "@/lib/fonts";
import { getDict } from "@/lib/i18n";
import { rootMetadata } from "@/lib/i18n/metadata";
import "../globals.css";

// The French root layout: everything under /fr. See (en)/layout.tsx.
export const metadata = rootMetadata("fr");

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const t = getDict("fr");
  return (
    <html lang="fr" className={dmSans.variable}>
      <body
        className="flex min-h-screen flex-col overflow-x-clip"
      >
        <Analytics />
        <CookieConsent locale="fr" />
        <LocaleProvider locale="fr" nav={t.nav} menu={t.menu} previews={t.previews} tutorPicture={t.pictureLabels.tutor}>
          {children}
          <Footer locale="fr" />
        </LocaleProvider>
      </body>
    </html>
  );
}
