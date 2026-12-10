import Nav from "@/components/Nav";
import FinalCta from "@/components/FinalCta";

/** Shared layout for the Product and "Who it's for" pages: hero, content, final CTA. */
export default function PageShell({
  title,
  line,
  ctaTitle,
  ctaSub,
  signupLabel,
  closedLabel,
  children,
}: {
  title: string;
  line: string;
  /** Closing CTA text, when the page has a Chinese version. */
  ctaTitle?: string;
  ctaSub?: string;
  /** Button text, when the page has a Chinese version. */
  signupLabel?: string;
  closedLabel?: string;
  children: React.ReactNode;
}) {
  return (
    <main className="flex flex-1 flex-col">
      <Nav />
      <div className="mx-auto w-full max-w-[1180px] px-6 lg:px-12">
        <section className="pt-14 text-center md:pt-[92px]">
          <h1 className="text-[clamp(2.4rem,5vw,3.8rem)] leading-[1.06] tracking-[-0.04em] [text-wrap:balance]">
            {title}
          </h1>
          <p className="mx-auto mt-5 max-w-[60ch] text-[1.08rem] leading-[1.6] text-text-muted">{line}</p>
        </section>
        <div className="pt-12 md:pt-16">{children}</div>
        <FinalCta title={ctaTitle} sub={ctaSub} signupLabel={signupLabel} closedLabel={closedLabel} />
      </div>
    </main>
  );
}
