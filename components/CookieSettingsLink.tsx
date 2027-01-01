"use client";

import { openSettings } from "@/components/consentStore";
import { useKidsPage } from "@/components/useKidsPage";

/** "Cookie settings" in the footer: every page and country, except kids pages. */
export default function CookieSettingsLink({ label, className }: { label: string; className: string }) {
  if (useKidsPage(false)) return null;
  return (
    <li>
      <button type="button" onClick={openSettings} className={`text-left ${className}`}>
        {label}
      </button>
    </li>
  );
}
