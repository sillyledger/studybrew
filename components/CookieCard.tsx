"use client";

import { useEffect, useId, useRef, useState } from "react";
import SiteLink from "@/components/SiteLink";
import { closeSettings, openSettings, saveChoice, useConsent } from "@/components/consentStore";
import { useKidsPage } from "@/components/useKidsPage";
import { analyticsAllowed, needsBanner } from "@/lib/consent";
import type { Dict } from "@/lib/i18n/en";

// The cookie banner (Europe only) and the cookie settings that replace it in the
// same spot. A plain card, not a dialog: the page stays usable, and nothing but
// a button press counts as a choice. Never on kids pages. z-40 keeps it under
// the site's menus and far under the Paddle checkout window.

const CARD =
  "cookie-card fixed inset-x-[12px] bottom-[12px] z-40 max-h-[calc(100dvh-24px)] overflow-y-auto rounded-[16px] bg-[#2b2b2e] p-[20px] text-[15px] leading-[1.5] text-[#e8e8e8] shadow-[0_16px_40px_-8px_rgba(0,0,0,0.55)] outline-none sm:bottom-[22px] sm:left-[22px] sm:right-auto sm:w-[400px]";
const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8e8e8]";
// One style for every button, so that none of them stands out. They keep their own
// width: stretched, a button alone on its row would look like the main one.
const BUTTON = `min-h-[44px] flex-none rounded-[9px] bg-[#414146] px-[8px] sm:px-[12px] py-[6px] text-[15px] font-semibold leading-[1.3] text-[#e8e8e8] transition-colors hover:bg-[#4c4c52] ${FOCUS}`;

type Text = Dict["consent"];

export default function CookieCard({ t }: { t: Text }) {
  const kids = useKidsPage(true);
  const { choice, askFirst, settingsOpen } = useConsent();
  const known = choice !== null || askFirst !== null;
  const settings = settingsOpen && known;

  return (
    // Always in the page, so that screen readers announce the banner when it appears.
    <div aria-live="polite">
      {kids ? null : settings ? (
        <Settings t={t} initial={analyticsAllowed(choice, askFirst)} />
      ) : needsBanner(choice, askFirst) ? (
        <section aria-label={t.title} className={CARD}>
          <p>
            {t.banner}{" "}
            <SiteLink href="/cookies" className={`rounded-[3px] underline underline-offset-[3px] ${FOCUS}`}>
              {t.policy}
            </SiteLink>
          </p>
          <div className="mt-[16px] flex flex-wrap gap-[8px]">
            <button type="button" className={BUTTON} onClick={() => saveChoice("analytics")}>
              {t.accept}
            </button>
            <button type="button" className={BUTTON} onClick={() => saveChoice("essential")}>
              {t.reject}
            </button>
            <button type="button" className={BUTTON} onClick={openSettings}>
              {t.settings}
            </button>
          </div>
        </section>
      ) : null}
    </div>
  );
}

function Settings({ t, initial }: { t: Text; initial: boolean }) {
  const [on, setOn] = useState(initial);
  const card = useRef<HTMLElement>(null);
  const id = useId();

  // The visitor asked for this panel, so focus moves to it, and back when it closes.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    card.current?.focus({ preventScroll: true });
    return () => {
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, []);

  return (
    <section
      ref={card}
      tabIndex={-1}
      aria-live="off"
      aria-labelledby={`${id}-title`}
      className={CARD}
      onKeyDown={(e) => {
        if (e.key === "Escape") closeSettings();
      }}
    >
      <p id={`${id}-title`} role="heading" aria-level={2} className="font-semibold">
        {t.title}
      </p>
      <div className="mt-[14px] flex items-start justify-between gap-[16px]">
        <div>
          <p className="font-semibold">{t.essential}</p>
          <p>{t.essentialBody}</p>
        </div>
        <span className="shrink-0">{t.alwaysOn}</span>
      </div>
      <div className="mt-[14px] flex items-start justify-between gap-[16px]">
        <div>
          <p id={`${id}-analytics`} className="font-semibold">
            {t.analytics}
          </p>
          <p id={`${id}-analytics-body`}>{t.analyticsBody}</p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-labelledby={`${id}-analytics`}
          aria-describedby={`${id}-analytics-body`}
          onClick={() => setOn(!on)}
          className={`relative h-[26px] w-[46px] shrink-0 rounded-full transition-colors ${on ? "bg-[#5DCAA5]" : "bg-[#5a5a60]"} ${FOCUS}`}
        >
          <span
            aria-hidden="true"
            className={`absolute left-[3px] top-[3px] h-[20px] w-[20px] rounded-full bg-white transition-transform motion-reduce:transition-none ${on ? "translate-x-[20px]" : ""}`}
          />
        </button>
      </div>
      <div className="mt-[18px] flex">
        <button type="button" className={BUTTON} onClick={() => saveChoice(on ? "analytics" : "essential")}>
          {t.save}
        </button>
      </div>
    </section>
  );
}
