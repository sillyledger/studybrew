"use client";

import { useState } from "react";

// Same look as the old home page import demo.
const MINI_BUTTON = "rounded-lg bg-teal px-3 py-1.5 text-[0.72rem] font-bold text-teal-ink";
const MINI_OUTLINE =
  "rounded-lg border border-line-strong px-3 py-1.5 text-[0.72rem] font-semibold text-text-primary transition-colors hover:bg-panel-hover";
const PILL = "shrink-0 rounded-md border border-line-strong px-1.5 py-0.5 text-[0.6rem] font-bold tracking-[0.08em]";

const TAB_IDS = ["link", "file", "text"] as const;

export type ImportPreviewText = {
  label: string;
  where: string;
  title: string;
  badge: string;
  aria: string;
  tabs: { label: string; box: string; hint: string }[];
  cta: string;
};

type TabId = (typeof TAB_IDS)[number];

export default function ImportPreview({ text }: { text: ImportPreviewText }) {
  const [tab, setTab] = useState<TabId>("link");
  const tabs = TAB_IDS.map((id, i) => ({ id, ...text.tabs[i] }));
  const current = tabs.find((t) => t.id === tab) ?? tabs[0];

  return (
    <div className="my-8 rounded-[16px] border border-line bg-panel p-4">
      <div className="mb-3 flex items-center justify-between text-[0.64rem] font-bold uppercase tracking-[0.12em]">
        <span className="text-text-muted-2">{text.label}</span>
        <span className="text-teal">{text.where}</span>
      </div>

      <div className="overflow-hidden rounded-[14px] border border-line-strong bg-panel-2">
        <div className="flex items-center justify-between gap-2 border-b border-line px-3 py-2 text-[0.68rem] text-text-muted-2">
          <b className="font-semibold text-text-muted">{text.title}</b>
          <span className={PILL}>{text.badge}</span>
        </div>

        <div role="tablist" aria-label={text.aria} className="flex flex-wrap gap-1.5 px-3 pt-3">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={t.id === tab}
              onClick={() => setTab(t.id)}
              className={t.id === tab ? MINI_BUTTON : MINI_OUTLINE}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mx-3 mt-3 rounded-lg border border-line-strong px-3 py-2.5 text-[0.76rem] text-text-muted">
          {current.box}
        </div>

        <div className="mx-3 mb-3 mt-3 flex items-center justify-between gap-3">
          <small className="text-[0.67rem] text-text-muted-2">{current.hint}</small>
          <span aria-hidden="true" className={MINI_BUTTON}>
            {text.cta}
          </span>
        </div>
      </div>
    </div>
  );
}
