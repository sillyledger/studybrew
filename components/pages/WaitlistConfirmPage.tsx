import Link from "@/components/SiteLink";
import Nav from "@/components/Nav";
import { getDict } from "@/lib/i18n";
import { localizeHref, type Locale } from "@/lib/i18n/config";

/** /waitlist/confirm: the double opt-in landing page for the tutor waitlist. */
export default function WaitlistConfirmPage({
  locale,
  status,
}: {
  locale: Locale;
  status?: string;
}) {
  const t = getDict(locale).waitlistConfirm;
  const content =
    status === "success"
      ? { heading: t.successHeading, body: t.successBody, link: t.successLink }
      : { heading: t.invalidHeading, body: t.invalidBody, link: t.invalidLink };

  return (
    <main className="flex flex-1 flex-col">
      <Nav />

      <div className="mx-auto w-full max-w-[640px] px-6 py-24 text-center">
        <div className="inline-flex rounded-full bg-teal-tint px-3 py-1.5 font-medium text-[0.7rem] text-teal">
          {t.badge}
        </div>
        <h1 className="mt-6 text-[clamp(2.2rem,4vw,3.1rem)] font-bold leading-[1.02]">
          {content.heading}
        </h1>
        <p className="mt-5 text-[1.06rem] leading-[1.65] text-text-muted">
          {content.body}
        </p>
        <Link
          href={localizeHref(locale, "/")}
          className="mt-8 inline-block font-medium text-[0.82rem] text-teal hover:underline"
        >
          {content.link}
        </Link>
      </div>
    </main>
  );
}
