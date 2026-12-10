"use client";

// Notes & import hero demo: pick a source (Link, .docx, .txt, PDF, Paste) and
// see the "before" turn into the same clean note. Static, no uploads.

import { useState } from "react";
import { FileIcon } from "@/components/Icons";
import { getDict, type Locale } from "@/lib/i18n";

const SOURCES = [
  { key: "link", label: "Link" },
  { key: "docx", label: ".docx", file: "why-we-sleep.docx", kind: "Word file · 2 pages" },
  { key: "txt", label: ".txt", file: "why-we-sleep.txt", kind: "Text file · 3 KB" },
  { key: "pdf", label: "PDF", file: "why-we-sleep.pdf", kind: "PDF · 4 pages" },
  { key: "paste", label: "Paste" },
] as const;

type Key = (typeof SOURCES)[number]["key"];

const Bar = ({ w, className = "bg-line-strong" }: { w: string; className?: string }) => (
  <span className={`block h-2 rounded-full ${className}`} style={{ width: w }} />
);

function Before({ k, t }: { k: Key; t: ReturnType<typeof getDict>["product"]["demo"]["import"] }) {
  if (k === "link") {
    return (
      <div className="overflow-hidden rounded-[12px] border border-line bg-panel">
        <div className="border-b border-line px-3 py-2 text-[0.66rem] text-text-muted-2">news-site.com/why-we-sleep</div>
        <div className="flex items-center justify-between bg-panel-hover px-3 py-2 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-text-muted-2">
          Ad <Bar w="60%" />
        </div>
        <div className="flex gap-2 px-3 py-2.5">
          <Bar w="18%" />
          <Bar w="14%" />
          <Bar w="20%" />
          <Bar w="12%" />
        </div>
        <div className="flex flex-col gap-2 px-3 pb-4 pt-1">
          <Bar w="70%" className="bg-text-muted/50" />
          <Bar w="95%" />
          <Bar w="88%" />
          <Bar w="40%" className="bg-panel-hover" />
          <Bar w="92%" />
        </div>
      </div>
    );
  }
  if (k === "paste") {
    return (
      <div className="rounded-[12px] border border-line bg-panel p-3.5">
        <div className="text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-text-muted-2">{t.pasteText}</div>
        <p className="mt-2 rounded-[8px] border border-line-strong bg-background p-3 font-mono text-[0.72rem] leading-[1.6] text-text-muted">
          scientists still argue about why we sleep.. one theory says the brain uses the night to tidy up
          <span className="ml-0.5 inline-block h-3 w-px animate-pulse bg-text-primary align-middle" />
        </p>
      </div>
    );
  }
  const src = SOURCES.find((s) => s.key === k)!;
  return (
    <div className="flex items-center gap-3.5 rounded-[12px] border border-line bg-panel p-4">
      <span className="flex h-12 w-10 shrink-0 items-center justify-center rounded-[8px] bg-blue/15 text-blue">
        <FileIcon className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <div className="truncate text-[0.86rem] font-semibold">{"file" in src ? src.file : ""}</div>
        <div className="mt-0.5 text-[0.72rem] text-text-muted">{"kind" in src ? t.kinds[k === "docx" ? 0 : k === "txt" ? 1 : 2] : ""}</div>
      </div>
    </div>
  );
}

function Word({ word, meaning }: { word: string; meaning: string }) {
  return (
    <span className="inline-flex flex-col align-baseline leading-[1.3]">
      <span className="border-b-2 border-blue">{word}</span>
      <span className="mt-0.5 text-[0.62rem] leading-[1.1] text-blue">{meaning}</span>
    </span>
  );
}

export default function ImportSwitcher({ locale = "en" }: { locale?: Locale }) {
  const t = getDict(locale).product.demo.import;
  const [key, setKey] = useState<Key>("link");
  return (
    <div className="p-5 sm:p-8">
      <div role="group" aria-label={t.aria} className="flex flex-wrap justify-center gap-2">
        {SOURCES.map((s) => (
          <button
            key={s.key}
            type="button"
            aria-pressed={key === s.key}
            onClick={() => setKey(s.key)}
            className={`rounded-full border px-3.5 py-1.5 text-[0.8rem] font-semibold transition-colors ${
              key === s.key ? "border-blue bg-blue/15 text-blue" : "border-line-strong text-text-muted hover:text-text-primary"
            }`}
          >
            {t.sources[SOURCES.indexOf(s)]}
          </button>
        ))}
      </div>

      <div className="mt-7 grid items-center gap-4 md:grid-cols-[minmax(0,1fr)_48px_minmax(0,1.25fr)] md:gap-5">
        <div key={`before-${key}`} className="home-pop">
          <div className="mb-2 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-text-muted-2">{t.before}</div>
          <Before k={key} t={t} />
        </div>
        <div className="flex justify-center text-blue" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-7 w-7 rotate-90 md:rotate-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 12h16M14 6l6 6-6 6" />
          </svg>
        </div>
        <div key={`after-${key}`} className="home-pop">
          <div className="mb-2 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-text-muted-2">{t.after}</div>
          <div className="rounded-[12px] border border-line bg-background p-5">
            <h3 className="text-[1.35rem] leading-tight">Why we sleep</h3>
            <p className="mt-3 text-[0.92rem] leading-[2.1] text-text-primary">
              Scientists still <Word word="argue" meaning="to disagree by talking" /> about why we sleep. One{" "}
              <Word word="theory" meaning="an idea that explains" /> says the brain uses the night to tidy up.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
