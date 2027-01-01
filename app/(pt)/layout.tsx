import Analytics from "@/components/Analytics";
import CookieConsent from "@/components/CookieConsent";
import Footer from "@/components/Footer";
import { LocaleProvider } from "@/components/LocaleProvider";
import { dmSans } from "@/lib/fonts";
import { getDict } from "@/lib/i18n";
import { rootMetadata } from "@/lib/i18n/metadata";
import "../globals.css";

// The Brazilian Portuguese root layout: everything under /pt-br. See (en)/layout.tsx.
export const metadata = rootMetadata("pt-BR");

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const t = getDict("pt-BR");
  return (
    <html lang="pt-BR" className={dmSans.variable}>
      <body
        className="flex min-h-screen flex-col overflow-x-clip"
      >
        <Analytics />
        <CookieConsent locale="pt-BR" />
        <LocaleProvider locale="pt-BR" nav={t.nav} menu={t.menu} previews={t.previews} tutorPicture={t.pictureLabels.tutor}>
          {children}
          <Footer locale="pt-BR" />
        </LocaleProvider>
      </body>
    </html>
  );
}
