export type AppWindowDemoProps = {
  /** Anchor id, so a hero button can scroll to it. */
  id?: string;
  /** Address shown in the top bar. */
  url?: string;
  /** Accessible name for the demo region. */
  label: string;
  /** The app screen inside the window (usually a client component). */
  children: React.ReactNode;
  /** Small line above the window, e.g. "Preview, not live yet". */
  note?: React.ReactNode;
};

/** A wide pretend app window: top bar with 3 dots and an address, then the demo. */
export default function AppWindowDemo({ id, url = "app.studybrew.co", label, children, note }: AppWindowDemoProps) {
  return (
    <section id={id} aria-label={label} className="scroll-mt-24 pt-16 md:pt-20">
      {note && <div className="mb-3 text-center">{note}</div>}
      <div className="overflow-hidden rounded-[22px] border border-line-strong bg-panel-2 text-left">
        <div className="relative flex h-10 items-center border-b border-line px-4" aria-hidden="true">
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          </span>
          <span className="absolute left-1/2 -translate-x-1/2 rounded-md bg-background px-3 py-0.5 text-[0.7rem] text-text-muted-2">
            {url}
          </span>
        </div>
        {children}
      </div>
    </section>
  );
}
