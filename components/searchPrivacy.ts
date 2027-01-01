"use client";

import { useSyncExternalStore } from "react";
import { hasSearchText, isStoriesHub } from "@/lib/kids";
import { GA_DISABLE_KEY } from "@/lib/site";

// What people type in the /stories search box (?q=) must never reach Google
// Analytics. Once there is search text, analytics stays off until the next full
// page load, even when the box is cleared again. Until then every SiteLink is a
// full page load, so the next page gets its analytics back.

let off = false;
const listeners = new Set<() => void>();

/** Call this BEFORE search text goes into the URL. */
export function turnAnalyticsOff() {
  if (off) return;
  off = true;
  (window as unknown as Record<string, unknown>)[GA_DISABLE_KEY] = true;
  // This page may have loaded without the no-referrer header (next.config.js):
  // the next page must not see the search text in its referrer.
  const meta = document.createElement("meta");
  meta.name = "referrer";
  meta.content = "no-referrer";
  document.head.appendChild(meta);
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** True from the first search text until the next full page load. */
export function useSearched(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => off || (isStoriesHub(window.location.pathname) && hasSearchText(window.location.search)),
    () => false,
  );
}
