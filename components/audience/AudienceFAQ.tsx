import Link from "next/link";
import { H2, SECTION } from "@/components/product/styles";

export type FAQItem = { q: string; a: string; link?: { href: string; label: string } };

export type AudienceFAQProps = { title: string; items: FAQItem[] };

/** Accordion (first item open) plus FAQPage structured data. */
export default function AudienceFAQ({ title, items }: AudienceFAQProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
  return (
    <section className={SECTION}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <h2 className={H2}>{title}</h2>
      <div className="mt-9 max-w-[780px] border-t border-line">
        {items.map((i, n) => (
          <details key={i.q} open={n === 0} className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[1.05rem] font-semibold [&::-webkit-details-marker]:hidden">
              {i.q}
              <span
                aria-hidden="true"
                className="h-[9px] w-[9px] shrink-0 rotate-45 border-b-[1.5px] border-r-[1.5px] border-current text-text-muted transition-transform duration-200 group-open:-rotate-[135deg]"
              />
            </summary>
            <p className="max-w-[64ch] pb-5 text-[0.95rem] leading-[1.65] text-text-muted">
              {i.a}
              {i.link && (
                <>
                  {" "}
                  <Link href={i.link.href} className="font-semibold text-teal underline-offset-4 hover:underline">
                    {i.link.label}
                  </Link>
                </>
              )}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
