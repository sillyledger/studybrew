import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import { SignupButton } from "@/components/FinalCta";
import DemoPlayground from "@/components/demo/DemoPlayground";
import { BTN_GHOST, BTN_PRIMARY, H2 } from "@/components/product/styles";
import { FREE_WORD_LIMIT } from "@/lib/pricing";

const TITLE = "Try Study Brew: Live Demo, No Sign-up";
const DESCRIPTION =
  "Try Study Brew in your browser with a sample story. Tap a word, save it, change its meaning and review it. No sign-up, and nothing is saved when you leave.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/demo" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://studybrew.co/demo",
    siteName: "Study Brew",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function DemoPage() {
  return (
    <main className="flex flex-1 flex-col">
      <Nav />
      <div className="mx-auto w-full max-w-[1180px] px-6 lg:px-12">
        <section className="pt-14 text-center md:pt-[92px]">
          <span className="inline-flex items-center gap-2 rounded-full border border-teal/40 bg-teal-tint px-3.5 py-1.5 text-[0.78rem] font-semibold text-teal">
            <span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden="true" />
            Live demo · No sign-up
          </span>
          <h1 className="mx-auto mt-5 max-w-[20ch] text-[clamp(2.4rem,5.4vw,4.1rem)] leading-[1.05] tracking-[-0.04em] [text-wrap:balance]">
            Try Study Brew right here.
          </h1>
          <p className="mx-auto mt-[22px] max-w-[58ch] text-[1.08rem] leading-[1.6] text-text-muted">
            This works like the real app, with a sample story. Tap a word, save it and review it. Nothing is saved when you leave.
          </p>
          <div className="mt-[30px] flex flex-wrap justify-center gap-3">
            <SignupButton className={BTN_PRIMARY} />
            <Link href="/pricing" className={BTN_GHOST}>
              See pricing
            </Link>
          </div>
        </section>

        <DemoPlayground />

        <section className="pb-24 pt-24 text-center max-sm:pb-16 max-sm:pt-16 md:pb-[130px] md:pt-[130px]">
          <h2 className={`${H2} mx-auto max-w-[20ch] max-sm:text-[1.85rem]`}>Like how it feels? It&apos;s better with your own notes.</h2>
          <p className="mx-auto mt-3.5 max-w-[56ch] text-[1rem] leading-[1.6] text-text-muted">
            Free to start: every story, read and practice game, up to {FREE_WORD_LIMIT} saved words and nothing to set up.
          </p>
          <div className="mt-[30px] flex flex-wrap justify-center gap-3">
            <SignupButton className={BTN_PRIMARY} />
            <Link href="/pricing" className={BTN_GHOST}>
              See pricing
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
