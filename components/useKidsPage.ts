"use client";

import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { isKidsFilter, isKidsPath, isStoriesHub } from "@/lib/kids";

// The query string only changes between kids and not kids with a full page load.
const subscribe = () => () => {};

/**
 * True on kids pages, including /stories with a Story Valley filter. /stories is
 * prerendered without its query string, so until the browser has read it the
 * answer there is `whileUnknown`.
 */
export function useKidsPage(whileUnknown: boolean): boolean {
  const pathname = usePathname();
  const hub = isStoriesHub(pathname);
  const filtered = useSyncExternalStore(
    subscribe,
    () => hub && isKidsFilter(window.location.search),
    () => hub && whileUnknown,
  );
  return isKidsPath(pathname) || filtered;
}
