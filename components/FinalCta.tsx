import Link from "next/link";
import { APP_WELCOME_URL, SIGNUPS_OPEN } from "@/lib/site";

const BTN_PRIMARY =
  "inline-flex items-center justify-center gap-2 rounded-[12px] border border-teal bg-teal px-[26px] py-3.5 text-[0.92rem] font-semibold text-teal-ink transition-[opacity,background-color] hover:opacity-90";

/** "Sign up free" once sign-ups open, otherwise the roadmap. */
export function SignupButton({
  className = BTN_PRIMARY,
  closedLabel = "See the roadmap",
}: {
  className?: string;
  closedLabel?: string;
}) {
  return SIGNUPS_OPEN ? (
    <a href={APP_WELCOME_URL} className={className}>
      Sign up free
    </a>
  ) : (
    <Link href="/roadmap" className={className}>
      {closedLabel}
    </Link>
  );
}

/** The closing "Start with one word." section (homepage and the product pages). */
export default function FinalCta() {
  return (
    // Phones (max-sm): tighter spacing and line height, a size that keeps
    // the headline on one line. From sm up it's unchanged.
    <section className="pb-24 pt-28 text-center max-sm:pb-16 max-sm:pt-16 md:pb-[130px] md:pt-[150px]">
      <h2 className="text-[clamp(2.2rem,4.6vw,3.4rem)] tracking-[-0.04em] max-sm:text-[1.85rem] max-sm:leading-[1.1] max-sm:[text-wrap:balance]">
        Start with one word.
      </h2>
      <p className="mx-auto mt-3.5 text-[1rem] text-text-muted max-sm:mt-2.5 max-sm:leading-[1.4]">Free to start.</p>
      <div className="mt-[30px] flex justify-center">
        <SignupButton />
      </div>
    </section>
  );
}
