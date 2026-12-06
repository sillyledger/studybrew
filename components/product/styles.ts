// Shared classes for the feature pages (same buttons, cards and type as the homepage).

const BTN_LG =
  "inline-flex items-center justify-center gap-2 rounded-[12px] border px-[26px] py-3.5 text-[0.92rem] font-semibold transition-[opacity,background-color]";
export const BTN_PRIMARY = `${BTN_LG} border-teal bg-teal text-teal-ink hover:opacity-90`;
export const BTN_GHOST = `${BTN_LG} border-line-strong text-text-primary hover:bg-panel-hover`;

export const CARD = "flex flex-col rounded-[18px] border border-line bg-panel-2 p-[22px]";

/** Section spacing between blocks on a feature page. */
export const SECTION = "pt-24 md:pt-32";

export const H2 =
  "text-[clamp(2rem,4vw,2.9rem)] leading-[1.08] tracking-[-0.035em] [text-wrap:balance]";
export const LEAD = "text-[1rem] leading-[1.65] text-text-muted";
