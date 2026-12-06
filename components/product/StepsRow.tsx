import { H2, SECTION } from "./styles";

export type StepsRowProps = {
  title: string;
  /** Numbered 01, 02, 03 in order. */
  steps: { title: string; body: string }[];
};

export default function StepsRow({ title, steps }: StepsRowProps) {
  return (
    <section className={SECTION}>
      <h2 className={H2}>{title}</h2>
      <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
        {steps.map((s, i) => (
          <li key={s.title} className="border-t border-line-strong pt-5">
            <span className="text-[0.78rem] font-bold text-teal">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-3 text-[1.2rem]">{s.title}</h3>
            <p className="mt-2 text-[0.92rem] leading-[1.6] text-text-muted">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
