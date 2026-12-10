/** Tiny "Soon" tag for Help articles that are not live yet. */
export default function SoonTag({ label = "Soon" }: { label?: string }) {
  return (
    <span className="shrink-0 rounded border border-line-strong px-1 py-px text-[0.55rem] font-bold uppercase tracking-[0.08em]">
      {label}
    </span>
  );
}
