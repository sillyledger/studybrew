"use client";

import { useEffect } from "react";
import Script from "next/script";
import { useKidsPage } from "@/components/useKidsPage";

const GA_ID = "G-YJBP409ZS3";

// Set once Google's script has been added to this document.
let loaded = false;

/** Google Analytics, never on kids pages (lib/kids.ts). */
export default function Analytics() {
  const blocked = useKidsPage(true);

  useEffect(() => {
    (window as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] = blocked;
    if (!blocked) loaded = true;
    // Links into kids pages are full page loads, so this should not happen. If
    // one is ever missed, reload to get Google's script out of memory.
    else if (loaded) window.location.reload();
  }, [blocked]);

  if (blocked) return null;

  return (
    <>
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-YJBP409ZS3"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-YJBP409ZS3', { allow_google_signals: false, allow_ad_personalization_signals: false });
          `}
      </Script>
    </>
  );
}
