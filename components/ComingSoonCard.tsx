import Link from "next/link";
import { SignupButton } from "@/components/FinalCta";

const BTN =
  "inline-flex items-center justify-center rounded-[12px] border px-[22px] py-3 text-[0.9rem] font-semibold transition-[opacity,background-color]";

/** Placeholder content for pages that aren't written yet. */
export default function ComingSoonCard() {
  return (
    <section className="mx-auto max-w-[560px] rounded-[18px] border border-line bg-panel-2 p-7 text-center sm:p-9">
      <p className="text-[1.05rem] font-semibold">More about this is coming soon.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <SignupButton className={`${BTN} border-teal bg-teal text-teal-ink hover:opacity-90`} />
        <Link href="/help" className={`${BTN} border-line-strong text-text-primary hover:bg-panel-hover`}>
          Help
        </Link>
      </div>
    </section>
  );
}
