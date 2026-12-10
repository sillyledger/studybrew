import Nav from "@/components/Nav";
import { getDict } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

/** Shared by app/(en)/contact and app/(zh)/zh/contact. */
export default function ContactPage({ locale }: { locale: Locale }) {
  const t = getDict(locale).contact;

  return (
    <main className="flex flex-1 flex-col">
      <Nav />

      {/* Page head */}
      <div className="mx-auto w-full max-w-[1180px] px-6 pb-10 pt-10 md:px-14 md:pt-16">
        <div className="mb-[1.1rem] font-medium text-[0.8rem] text-teal">
          {t.eyebrow}
        </div>
        <h1 className="max-w-[16ch] text-[clamp(2.2rem,4vw,3.1rem)] font-bold leading-[1.02]">
          {t.title}
        </h1>
        <p className="mt-4 max-w-[54ch] text-[1.02rem] leading-[1.6] text-text-muted">
          {t.lead}
        </p>
      </div>

      {/* Contact panel */}
      <div className="mx-auto w-full max-w-[1180px] px-6 pb-20 md:px-14">
        <div className="relative max-w-[560px] rounded-[22px] bg-panel px-7 py-9 sm:py-12 sm:pl-12 sm:pr-10 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.7)] md:pl-[4.5rem]">
          <span className="absolute -left-px top-[2.45rem] h-8 sm:top-[3.2rem] w-2 rounded-r-[6px] bg-teal" />
          <div className="mb-2 font-medium text-[0.74rem] text-text-muted-2">
            {t.emailLabel}
          </div>
          <a
            href="mailto:pieter@point7.be"
            className="break-words text-[1.35rem] font-bold text-text-primary transition-colors hover:text-teal sm:text-[1.6rem]"
          >
            pieter@point7.be
          </a>
          <p className="mt-4 max-w-[40ch] text-[0.9rem] leading-[1.6] text-text-muted">
            {t.emailNote}
          </p>
        </div>
      </div>
    </main>
  );
}
