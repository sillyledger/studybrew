import { H2, LEAD, SECTION } from "./styles";

export type FeatureSplitProps = {
  title: string;
  text: string;
  /** The visual on the right (or left with `reverse`). */
  children: React.ReactNode;
  reverse?: boolean;
};

/** Heading and text on one side, a panel on the other. Stacks on phones. */
export default function FeatureSplit({ title, text, children, reverse = false }: FeatureSplitProps) {
  return (
    <section className={`${SECTION} grid items-center gap-10 md:grid-cols-2 md:gap-14`}>
      <div className={reverse ? "md:order-2" : ""}>
        <h2 className={H2}>{title}</h2>
        <p className={`${LEAD} mt-5 max-w-[46ch]`}>{text}</p>
      </div>
      <div className={reverse ? "md:order-1" : ""}>{children}</div>
    </section>
  );
}
