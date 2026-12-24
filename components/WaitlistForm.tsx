"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n/config";

type Status = "idle" | "loading" | "success" | "error";

/** The words on the form. English by default; the Chinese pages pass the zh-CN set. */
export type WaitlistText = {
  join: string;
  note: string;
  joining: string;
  success: string;
  emailLabel: string;
  placeholder: string;
  failed: string;
};

const EN_TEXT: WaitlistText = {
  join: "Join waitlist",
  note: "No spam. One email, when notes are ready.",
  joining: "Joining...",
  success: "Check your inbox to confirm your spot.",
  emailLabel: "Email address",
  placeholder: "you@email.com",
  failed: "Failed to join waitlist",
};

type Props = {
  /** Which list to join. "tutor" goes to the tutor waitlist audience. */
  list?: "waitlist" | "tutor";
  /** "light" matches the site's light buttons; default is the teal pill. */
  tone?: "teal" | "light";
  submitLabel?: string;
  /** Field above a full-width button at every width, for narrow places such as a
   *  pricing card. Without it the form is stacked on phones only. */
  stacked?: boolean;
  /** Small line under the form; null hides it. */
  note?: string | null;
  /** Form text in the page's language (default English). */
  text?: WaitlistText;
  className?: string;
  /** id for the email field, when a page has more than one form for the same list. */
  inputId?: string;
  /** The page's language, so the confirm email arrives in it. */
  locale?: Locale;
};

export default function WaitlistForm({
  list = "waitlist",
  tone = "teal",
  submitLabel,
  stacked = false,
  note,
  text = EN_TEXT,
  className = "mt-8 w-full max-w-[400px]",
  inputId,
  locale = "en",
}: Props = {}) {
  const label = submitLabel ?? text.join;
  const noteText = note === undefined ? text.note : note;
  const fieldId = inputId ?? `${list}-email`;
  const border = tone === "light" ? "border-line-strong" : "border-line";
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(list === "tutor" ? { email, list, locale } : { email, locale }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || text.failed);
      }
      setStatus("success");
    } catch (err) {
      // The server's error messages are English, so other languages show their own.
      setError(text !== EN_TEXT || !(err instanceof Error) ? text.failed : err.message);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <p className={`${className} font-medium text-[0.82rem] text-teal`}>
        {text.success}
      </p>
    );
  }

  return (
    <div className={className}>
      <form
        onSubmit={handleSubmit}
        className={stacked ? "flex flex-col gap-2.5" : `flex flex-col gap-2.5 sm:flex-row sm:gap-0 sm:rounded-full sm:border sm:p-[5px] ${border}`}
      >
        <label htmlFor={fieldId} className="sr-only">
          {text.emailLabel}
        </label>
        <input
          id={fieldId}
          type="email"
          required
          placeholder={text.placeholder}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`min-w-0 bg-transparent px-4 font-sans text-[0.88rem] text-text-primary outline-none placeholder:text-text-muted ${
            stacked
              ? `w-full rounded-[9px] border py-3 focus-visible:border-text-muted ${border}`
              : `w-full rounded-[9px] border py-3 max-sm:focus-visible:border-text-muted sm:w-auto sm:flex-1 sm:border-none sm:py-2.5 ${border}`
          }`}
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className={`font-bold hover:opacity-90 disabled:opacity-60 ${
            stacked
              ? "w-full rounded-[9px] px-2 py-3 text-[0.9rem]"
              : "w-full rounded-[9px] px-2 py-3 text-[0.9rem] sm:w-auto sm:whitespace-nowrap sm:rounded-full sm:px-5 sm:py-2.5 sm:text-[0.8rem]"
          } ${
            tone === "light" ? "bg-text-primary text-background" : "bg-teal text-teal-ink"
          }`}
        >
          {status === "loading" ? text.joining : label}
        </button>
      </form>
      {noteText && (
        <p className="mt-3 font-medium text-[0.72rem] text-text-muted-2">{noteText}</p>
      )}
      {status === "error" && (
        <p className="mt-2 font-medium text-[0.72rem] text-coral">{error}</p>
      )}
    </div>
  );
}
