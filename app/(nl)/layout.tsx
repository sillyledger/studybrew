import Analytics from "@/components/Analytics";
import CookieConsent from "@/components/CookieConsent";
import Footer from "@/components/Footer";
import { LocaleProvider } from "@/components/LocaleProvider";
import { dmSans } from "@/lib/fonts";
import { getDict } from "@/lib/i18n";
import { rootMetadata } from "@/lib/i18n/metadata";
import "../globals.css";

// The Dutch root layout: everything under /nl. See (en)/layout.tsx.
export const metadata = rootMetadata("nl");

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const t = getDict("nl");
  return (
    <html lang="nl" className={dmSans.variable}>
      <body
        className="flex min-h-screen flex-col overflow-x-clip"
      >
        <Analytics />
        <CookieConsent locale="nl" />
        <LocaleProvider locale="nl" nav={t.nav} menu={t.menu} previews={t.previews} tutorPicture={t.pictureLabels.tutor}>
          {children}
          <Footer locale="nl" />
        </LocaleProvider>
      </body>
    </html>
  );
}
