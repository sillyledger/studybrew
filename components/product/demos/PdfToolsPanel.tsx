"use client";

// PDF import options: page range, split by chapter, already-imported notice.

import { useState } from "react";
import { FileIcon } from "@/components/Icons";
import { fmt, getDict, type Locale } from "@/lib/i18n";

export default function PdfToolsPanel({ locale = "en" }: { locale?: Locale }) {
  const dict = getDict(locale);
  const t = dict.product.demo.pdf;
  const [split, setSplit] = useState(true);
  return (
    <div className="rounded-[18px] border border-line bg-panel-2 p-6 sm:p-7">
      <div className="flex items-center gap-3.5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[11px] bg-blue/15 text-blue">
          <FileIcon className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <div className="truncate text-[0.95rem] font-semibold">Biology_Unit3.pdf</div>
          <div className="text-[0.78rem] text-text-muted">{fmt(dict.pictureLabels.pdfPages, { n: 48 })}</div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2.5 text-[0.88rem]">
        <span className="text-text-muted">{t.pages}</span>
        <span className="rounded-[8px] border border-line-strong bg-background px-3 py-1.5 font-semibold">12</span>
        <span className="text-text-muted">{t.to}</span>
        <span className="rounded-[8px] border border-line-strong bg-background px-3 py-1.5 font-semibold">20</span>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={split}
        onClick={() => setSplit(!split)}
        className="mt-5 flex w-full items-center justify-between rounded-[10px] border border-line bg-background px-4 py-3 text-[0.88rem] font-medium"
      >
        {t.split}
        <span aria-hidden="true" className={`relative h-5 w-9 rounded-full transition-colors ${split ? "bg-blue" : "bg-panel-hover"}`}>
          <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-[left] ${split ? "left-[18px]" : "left-0.5"}`} />
        </span>
      </button>

      <p className="mt-4 rounded-[10px] border border-blue/30 bg-blue/10 px-4 py-2.5 text-[0.82rem] text-blue">
        {t.skipped}
      </p>
    </div>
  );
}
