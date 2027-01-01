import Analytics from "@/components/Analytics";
import CookieConsent from "@/components/CookieConsent";
import Footer from "@/components/Footer";
import { LocaleProvider } from "@/components/LocaleProvider";
import { dmSans } from "@/lib/fonts";
import { getDict } from "@/lib/i18n";
import { rootMetadata } from "@/lib/i18n/metadata";
import "../globals.css";

// The Spanish root layout: everything under /es. See (en)/layout.tsx.
export const metadata = rootMetadata("es");

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const t = getDict("es");
  return (
    <html lang="es" className={dmSans.variable}>
      <body
        className="flex min-h-screen flex-col overflow-x-clip"
      >
        <Analytics />
        <CookieConsent locale="es" />
        <LocaleProvider locale="es" nav={t.nav} menu={t.menu} previews={t.previews} tutorPicture={t.pictureLabels.tutor}>
          {children}
          <Footer locale="es" />
        </LocaleProvider>
      </body>
    </html>
  );
}
