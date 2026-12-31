import Link from "@/components/SiteLink";
import { APP_WELCOME_URL, SIGNUPS_OPEN } from "@/lib/site";

const BTN_PRIMARY =
  "inline-flex items-center justify-center gap-2 rounded-[12px] border border-teal bg-teal px-[26px] py-3.5 text-[0.92rem] font-semibold text-teal-ink transition-[opacity,background-color] hover:opacity-90";

/** "Sign up free" once sign-ups open, otherwise the roadmap. */
export function SignupButton({
  className = BTN_PRIMARY,
  label = "Sign up free",
  closedLabel = "See the roadmap",
  roadmapHref = "/roadmap",
}: {
  className?: string;
  /** The button's text once sign-ups are open. */
  label?: string;
  /** The button's text while sign-ups are closed (it links to the roadmap). */
  closedLabel?: string;
  /** Localized target while sign-ups are closed. */
  roadmapHref?: string;
}) {
  return SIGNUPS_OPEN ? (
    <a href={APP_WELCOME_URL} className={className}>
      {label}
    </a>
  ) : (
    <Link href={roadmapHref} className={className}>
      {closedLabel}
    </Link>
  );
}

/** Secondary "Try the demo" button: a muted outline next to the green sign-up
 *  button, same height and radius. One colour for label and arrow. */
const BTN_DEMO =
  "inline-flex items-center justify-center gap-2 rounded-[12px] border border-text-muted px-[26px] py-3.5 text-[0.92rem] font-semibold text-text-muted transition-colors hover:border-text-primary hover:text-text-primary";

export function DemoButton({ href, label, className = "" }: { href: string; label: string; className?: string }) {
  return (
    <Link href={href} className={`${BTN_DEMO} ${className}`}>
      {label}
      <span aria-hidden="true">→</span>
    </Link>
  );
}

/** Sign-up + demo pair: stacked full width on phones, side by side and
 *  centred from 768px up. */
export const CTA_PAIR = "flex flex-col gap-2 md:flex-row md:justify-center md:gap-3";

/** The closing "Start with one word." section (homepage and the product pages). */
export default function FinalCta({
  title = "Start with one word.",
  sub = "Free to start.",
  signupLabel,
  closedLabel,
  demo,
}: {
  title?: string;
  sub?: string;
  signupLabel?: string;
  closedLabel?: string;
  /** Adds a "Try the demo" button next to sign-up (homepage only). */
  demo?: { href: string; label: string };
} = {}) {
  return (
    // Phones (max-sm): tighter spacing and line height, a size that keeps
    // the headline on one line. From sm up it's unchanged.
    <section className="pb-24 pt-28 text-center max-sm:pb-16 max-sm:pt-16 md:pb-[130px] md:pt-[150px]">
      <h2 className="text-[clamp(2.2rem,4.6vw,3.4rem)] tracking-[-0.04em] max-sm:text-[1.85rem] max-sm:leading-[1.1] max-sm:[text-wrap:balance]">
        {title}
      </h2>
      <p className="mx-auto mt-3.5 text-[1rem] text-text-muted max-sm:mt-2.5 max-sm:leading-[1.4]">{sub}</p>
      {demo ? (
        <div className={`mt-[30px] ${CTA_PAIR}`}>
          <SignupButton label={signupLabel} closedLabel={closedLabel} className={`${BTN_PRIMARY} max-md:w-full`} />
          <DemoButton href={demo.href} label={demo.label} className="max-md:w-full" />
        </div>
      ) : (
        <div className="mt-[30px] flex justify-center">
          <SignupButton label={signupLabel} closedLabel={closedLabel} />
        </div>
      )}
    </section>
  );
}
