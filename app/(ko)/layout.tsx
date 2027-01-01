import Analytics from "@/components/Analytics";
import CookieConsent from "@/components/CookieConsent";
import Footer from "@/components/Footer";
import { LocaleProvider } from "@/components/LocaleProvider";
import { dmSans } from "@/lib/fonts";
import { getDict } from "@/lib/i18n";
import { rootMetadata } from "@/lib/i18n/metadata";
import "../globals.css";

// The Korean root layout: everything under /ko. See (en)/layout.tsx.
export const metadata = rootMetadata("ko");

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const t = getDict("ko");
  return (
    <html lang="ko" className={dmSans.variable}>
      <body
        className="flex min-h-screen flex-col overflow-x-clip"
      >
        <Analytics />
        <CookieConsent locale="ko" />
        <LocaleProvider locale="ko" nav={t.nav} menu={t.menu} previews={t.previews} tutorPicture={t.pictureLabels.tutor}>
          {children}
          <Footer locale="ko" />
        </LocaleProvider>
      </body>
    </html>
  );
}
