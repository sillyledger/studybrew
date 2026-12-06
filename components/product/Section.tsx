import { H2, LEAD, SECTION } from "./styles";

export type SectionProps = {
  title: string;
  sub?: string;
  /** Centre the heading (and the sub line). */
  center?: boolean;
  /** Put the sub line under the content instead of under the heading. */
  subBelow?: boolean;
  id?: string;
  children: React.ReactNode;
};

/** A feature page section: H2, optional sub line, then the content. */
export default function Section({ title, sub, center = false, subBelow = false, id, children }: SectionProps) {
  const subEl = sub && <p className={`${LEAD} ${subBelow ? "mt-8" : "mt-4"} ${center ? "mx-auto max-w-[56ch]" : "max-w-[60ch]"}`}>{sub}</p>;
  return (
    <section id={id} className={`${SECTION} ${center ? "text-center" : ""}`}>
      <h2 className={`${H2} ${center ? "mx-auto" : ""}`}>{title}</h2>
      {!subBelow && subEl}
      <div className="mt-9 text-left">{children}</div>
      {subBelow && subEl}
    </section>
  );
}
