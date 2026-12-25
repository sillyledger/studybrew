import type { Metadata } from "next";
import Nav from "@/components/Nav";
import { getDict } from "@/lib/i18n";
import { notFoundMetadata } from "@/lib/i18n/metadata";

export const metadata: Metadata = notFoundMetadata("pt-BR");

// The 404 page for URLs under /pt-br that don't exist (shown by the catch-all page next to this file).
export default function NotFound() {
  const t = getDict("pt-BR").notFound;
  return (
    <main className="flex flex-1 flex-col">
      <Nav />
      <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-24 text-center">
        <h1 className="text-3xl font-bold">{t.title}</h1>
        <p className="max-w-md text-text-muted">{t.body}</p>
        <a href="/pt-br" className="border-b border-teal-dim pb-0.5 text-sm font-medium text-teal">
          {t.home}
        </a>
      </div>
    </main>
  );
}
