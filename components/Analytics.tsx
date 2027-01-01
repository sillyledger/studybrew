"use client";

import { useEffect } from "react";
import Script from "next/script";
import { startConsent, useConsent } from "@/components/consentStore";
import { useSearched } from "@/components/searchPrivacy";
import { useKidsPage } from "@/components/useKidsPage";
import { analyticsAllowed } from "@/lib/consent";
import { GA_DISABLE_KEY } from "@/lib/site";

// Set once Google's script has been added to this document.
let loaded = false;

/** Google Analytics, only when the visitor's country or choice allows it (consentStore.ts), never on kids pages (lib/kids.ts) or with search text (searchPrivacy.ts). */
export default function Analytics() {
  const kids = useKidsPage(true);
  const searched = useSearched();
  const { choice, askFirst } = useConsent();
  const blocked = kids || searched || !analyticsAllowed(choice, askFirst);

  // Kids pages have no analytics to decide about, so nothing is looked up there.
  useEffect(() => {
    if (!kids) startConsent();
  }, [kids]);

  useEffect(() => {
    (window as unknown as Record<string, unknown>)[GA_DISABLE_KEY] = blocked;
    if (!blocked) loaded = true;
    // Links into kids pages are full page loads, so this should not happen. If
    // one is ever missed, reload to get Google's script out of memory.
    else if (kids && loaded) window.location.reload();
  }, [blocked, kids]);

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
