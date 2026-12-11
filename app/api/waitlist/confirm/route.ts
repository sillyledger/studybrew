import { NextResponse } from "next/server";
import { resend, audienceFor } from "@/lib/resend";
import { verifyConfirmToken } from "@/lib/waitlist-token";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const token = url.searchParams.get("token") ?? "";
  const { valid, email, list, locale } = verifyConfirmToken(token);
  // A signup made on a Chinese site lands on that language's confirmation page.
  const path =
    locale === "zh-CN" ? "/zh/waitlist/confirm" : locale === "zh-TW" ? "/zh-tw/waitlist/confirm" : "/waitlist/confirm";
  const redirectTo = (status: "success" | "invalid") =>
    NextResponse.redirect(new URL(`${path}?status=${status}`, url));

  if (!valid || !email) return redirectTo("invalid");

  try {
    const { error } = await resend.contacts.update({
      email,
      audienceId: audienceFor(list ?? "waitlist"),
      unsubscribed: false,
    });
    if (error) throw error;
  } catch (err) {
    console.error("[waitlist] Failed to confirm contact", err);
    return redirectTo("invalid");
  }

  return redirectTo("success");
}
