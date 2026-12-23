// A plan price with its "/ year" or "/ forever", on /pricing and the homepage.
// The period is small and muted. It sits on the price's baseline and drops
// below the price when the card is too narrow, so it never leaves the card.
export default function PlanPrice({
  amount,
  period,
  className,
}: {
  amount: string;
  period: string;
  /** Size of the amount. */
  className: string;
}) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
      <span className={`font-bold ${className}`}>{amount}</span>
      <span className="text-[1rem] font-medium leading-[1.3] text-text-muted">/ {period}</span>
    </div>
  );
}
