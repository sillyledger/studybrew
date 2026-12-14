import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { APP_STORIES_TAG } from "@/lib/app-stories-cache";

// POST /api/revalidate-stories: the app (app.studybrew.co) calls this right
// after Study Brew Studio publishes, updates or unpublishes a story of any
// show. It drops every cached page and every cached app API answer on the
// site: /stories, /topics, Echo Room, story and character pages, in every
// language, and the sitemap. The next visitor gets a fresh page.
//
// No secret and no input: the call only says "look again". The site asks the
// app when a story last changed (GET /api/public/stories?changed, never
// cached) and refreshes only for a change in the last few minutes that this
// server hasn't refreshed for yet, so calling it again does nothing.

export const dynamic = "force-dynamic";

const CHANGED_URL = "https://app.studybrew.co/api/public/stories?changed";
// A change older than this is already past the site's own cache times.
const RECENT_MS = 10 * 60 * 1000;

let lastRefreshedFor = 0;

export async function POST() {
  let changedAt: number;
  try {
    const res = await fetch(CHANGED_URL, { cache: "no-store", signal: AbortSignal.timeout(8000) });
    if (!res.ok) return NextResponse.json({ ok: false, error: `app answered ${res.status}` }, { status: 502 });
    const data = (await res.json()) as { changed_at?: unknown };
    changedAt = typeof data.changed_at === "string" ? Date.parse(data.changed_at) : NaN;
  } catch (error) {
    console.warn("[revalidate-stories] Couldn't reach the app:", error);
    return NextResponse.json({ ok: false, error: "app not reachable" }, { status: 502 });
  }

  if (!Number.isFinite(changedAt) || Date.now() - changedAt > RECENT_MS || changedAt <= lastRefreshedFor) {
    return NextResponse.json({ ok: true, refreshed: false });
  }

  lastRefreshedFor = changedAt;
  revalidateTag(APP_STORIES_TAG);
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true, refreshed: true });
}
