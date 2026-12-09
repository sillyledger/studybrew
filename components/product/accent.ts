// One accent colour per feature page, for icons, highlights and the eyebrow.
// Buttons stay teal. Only site colour tokens (tailwind.config.ts).

export type Accent = "teal" | "blue" | "coral" | "yellow" | "purple";

/** wash: a very light background for a highlighted column. */
export const ACCENT: Record<Accent, { text: string; bg: string; tile: string; soft: string; border: string; wash: string }> = {
  teal: { text: "text-teal", bg: "bg-teal", tile: "bg-teal/15 text-teal", soft: "border-teal/30 bg-teal/10", border: "border-teal", wash: "bg-teal/[0.06]" },
  blue: { text: "text-blue", bg: "bg-blue", tile: "bg-blue/15 text-blue", soft: "border-blue/30 bg-blue/10", border: "border-blue", wash: "bg-blue/[0.07]" },
  coral: { text: "text-coral", bg: "bg-coral", tile: "bg-coral/15 text-coral", soft: "border-coral/30 bg-coral/10", border: "border-coral", wash: "bg-coral/[0.07]" },
  yellow: { text: "text-yellow", bg: "bg-yellow", tile: "bg-yellow/15 text-yellow", soft: "border-yellow/30 bg-yellow/10", border: "border-yellow", wash: "bg-yellow/[0.06]" },
  purple: { text: "text-purple", bg: "bg-purple", tile: "bg-purple/15 text-purple", soft: "border-purple/30 bg-purple/10", border: "border-purple", wash: "bg-purple/[0.07]" },
};
