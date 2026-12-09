// The "/ year" or "/ forever" after a plan price, on /pricing and the homepage.
// Put it inside the price element: it sizes in em (70% of the price), is white
// and sits on the price's baseline. whitespace-nowrap keeps it on the price's line.
export default function PricePeriod({ period }: { period: string }) {
  return (
    <span className="ml-[0.3em] whitespace-nowrap text-[0.7em] font-semibold tracking-normal text-[#ffffff]">
      / {period}
    </span>
  );
}
