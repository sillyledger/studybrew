import Analytics from "@/components/Analytics";
import CookieConsent from "@/components/CookieConsent";
import Footer from "@/components/Footer";
import { LocaleProvider } from "@/components/LocaleProvider";
import { dmSans } from "@/lib/fonts";
import { getDict } from "@/lib/i18n";
import { rootMetadata } from "@/lib/i18n/metadata";
import "../globals.css";

// The Chinese root layout: everything under /zh. See (en)/layout.tsx.
export const metadata = rootMetadata("zh-CN");

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const t = getDict("zh-CN");
  return (
    <html lang="zh-CN" className={dmSans.variable}>
      <body
        className="flex min-h-screen flex-col overflow-x-clip"
      >
        <Analytics />
        <CookieConsent locale="zh-CN" />
        <LocaleProvider locale="zh-CN" nav={t.nav} menu={t.menu} previews={t.previews} tutorPicture={t.pictureLabels.tutor}>
          {children}
          <Footer locale="zh-CN" />
        </LocaleProvider>
      </body>
    </html>
  );
}
