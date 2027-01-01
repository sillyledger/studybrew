"use client";

import { useSyncExternalStore } from "react";
import {
  CONSENT_COOKIE,
  CONSENT_MAX_AGE,
  analyticsAllowed,
  gaCookieDeletions,
  readConsent,
  type ConsentChoice,
} from "@/lib/consent";
import { GA_DISABLE_KEY, GA_ID } from "@/lib/site";

// The cookie choice of this visitor, shared by Analytics, the cookie card and
// the footer link. The rules are in lib/consent.ts.

type State = {
  choice: ConsentChoice | null;
  /** Europe (or unknown): analytics needs a yes first. null until we know. */
  askFirst: boolean | null;
  settingsOpen: boolean;
};

const UNKNOWN: State = { choice: null, askFirst: null, settingsOpen: false };
let state = UNKNOWN;
let started = false;
const listeners = new Set<() => void>();

function set(next: Partial<State>) {
  state = { ...state, ...next };
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useConsent(): State {
  return useSyncExternalStore(subscribe, () => state, () => UNKNOWN);
}

function stopAnalytics() {
  (window as unknown as Record<string, unknown>)[GA_DISABLE_KEY] = true;
  for (const cookie of gaCookieDeletions(window.location.hostname, GA_ID)) document.cookie = cookie;
}

/** Picks up a choice made in another tab, or on a later page before pressing Back. */
function syncFromCookie() {
  const choice = readConsent(document.cookie);
  if (!choice || choice === state.choice) return;
  if (choice === "essential") stopAnalytics();
  set({ choice });
}

/** Reads the saved choice and, when there is none, asks the server where the visitor is. */
export function startConsent() {
  if (started) return;
  started = true;
  window.addEventListener("pageshow", syncFromCookie);
  document.addEventListener("visibilitychange", syncFromCookie);

  const choice = readConsent(document.cookie);
  if (choice) {
    if (choice === "essential") stopAnalytics();
    set({ choice });
    return;
  }
  fetch("/api/consent", { cache: "no-store", signal: AbortSignal.timeout(8000) })
    .then((res) => (res.ok ? res.json() : null))
    .then((data: { askFirst?: unknown } | null) => set({ askFirst: data?.askFirst !== false }))
    .catch(() => set({ askFirst: true }));
}

let saving: AbortController | null = null;

export function saveChoice(choice: ConsentChoice) {
  const wasAllowed = analyticsAllowed(state.choice, state.askFirst);
  const secure = window.location.protocol === "https:" ? "; secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${choice}; path=/; max-age=${CONSENT_MAX_AGE}; samesite=lax${secure}`;
  // The server writes it again so that it really lasts six months (see the
  // route). Stop an older save first: its answer must not undo this choice.
  saving?.abort();
  saving = new AbortController();
  const saved = fetch("/api/consent", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ choice }),
    keepalive: true,
    signal: saving.signal,
  }).catch(() => undefined);

  if (choice === "essential") stopAnalytics();
  set({ choice, settingsOpen: false });
  // Analytics was running: reload to get its script out of memory.
  if (choice === "essential" && wasAllowed) {
    const reload = () => window.location.reload();
    Promise.race([saved, new Promise((done) => setTimeout(done, 1000))]).then(reload);
  }
}

export function openSettings() {
  set({ settingsOpen: true });
}

export function closeSettings() {
  set({ settingsOpen: false });
}
