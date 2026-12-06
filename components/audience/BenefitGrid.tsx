import { ACCENT, type Accent } from "@/components/product/accent";
import { CARD, H2, SECTION } from "@/components/product/styles";

export type Benefit = { word: string; color: Accent; title: string; body: string };

export type BenefitGridProps = { title: string; items: Benefit[] };

/** Cards with a big coloured word, a bold title and one muted line. 3 per row on wide screens. */
export default function BenefitGrid({ title, items }: BenefitGridProps) {
  return (
    <section className={SECTION}>
      <h2 className={H2}>{title}</h2>
      <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((b) => (
          <li key={b.word} className={CARD}>
            <span className={`text-[1.7rem] font-bold leading-none tracking-[-0.03em] ${ACCENT[b.color].text}`}>{b.word}</span>
            <h3 className="mt-4 text-[1.05rem]">{b.title}</h3>
            <p className="mt-1.5 text-[0.88rem] leading-[1.6] text-text-muted">{b.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
