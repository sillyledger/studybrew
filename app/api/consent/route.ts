import { NextResponse, type NextRequest } from "next/server";
import { CONSENT_COOKIE, CONSENT_MAX_AGE, isConsentChoice, mustAskFirst } from "@/lib/consent";

// The cookie banner's small API, so the pages themselves stay static.
export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "private, no-store" };

/** Must this visitor say yes before analytics may run? Decided by Vercel's country header. */
export function GET(req: NextRequest) {
  return NextResponse.json(
    { askFirst: mustAskFirst(req.headers.get("x-vercel-ip-country")) },
    { headers: NO_STORE },
  );
}

/** Saves the choice for six months. The page has already written the same
    cookie, but Safari keeps cookies written by a page for only 7 days. */
export async function POST(req: NextRequest) {
  const choice = ((await req.json().catch(() => null)) as { choice?: unknown } | null)?.choice;
  if (!isConsentChoice(choice)) return NextResponse.json({ ok: false }, { status: 400, headers: NO_STORE });
  const res = NextResponse.json({ ok: true }, { headers: NO_STORE });
  res.cookies.set(CONSENT_COOKIE, choice, {
    path: "/",
    maxAge: CONSENT_MAX_AGE,
    sameSite: "lax",
    secure: req.nextUrl.protocol === "https:",
  });
  return res;
}
