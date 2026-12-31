import Link from "@/components/SiteLink";
import Nav from "@/components/Nav";
import { getDict, localizeHref } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

const DRILLS = [
  { slug: "word-game", tab: "bg-coral" },
  { slug: "tongue-twisters", tab: "bg-teal" },
  { slug: "minimal-pairs", tab: "bg-blue" },
];

/** Shared by app/(en)/practice and app/(zh)/zh/practice. */
export default function PracticePage({ locale }: { locale: Locale }) {
  const t = getDict(locale).practice.hub;
  const drills = t.drills as Record<string, { name: string; description: string; count: string }>;

  return (
    <main className="flex flex-1 flex-col">
      <Nav />

      <div className="mx-auto w-full max-w-[1120px] px-6 pb-10 pt-10 md:px-14 md:pt-16">
        <h1 className="text-[clamp(2.2rem,4vw,3.1rem)] font-bold leading-[1.02]">
          {t.title}
        </h1>
        <p className="mt-4 max-w-[54ch] text-[1.02rem] leading-[1.6] text-text-muted">
          {t.intro}
        </p>
      </div>

      <div className="mx-auto w-full max-w-[1120px] px-6 pb-20 md:px-14">
        <div className="grid grid-cols-1 gap-[1.2rem] md:grid-cols-2">
          {DRILLS.map((drill) => {
            const copy = drills[drill.slug];
            return (
              <Link
                key={drill.slug}
                href={localizeHref(locale, `/practice/${drill.slug}`)}
                className="relative rounded-2xl bg-panel py-[1.8rem] pl-[2.4rem] pr-[1.7rem] transition-[transform,border-color] duration-200 hover:-translate-y-1"
              >
                <span
                  className={`absolute -left-px top-[1.8rem] h-[34px] w-2 rounded-r-[6px] ${drill.tab}`}
                />
                <h3 className="text-[1.15rem] font-bold">{copy.name}</h3>
                <p className="mt-1 text-[0.9rem] leading-[1.5] text-text-muted">
                  {copy.description}
                </p>
                <div className="mt-[1.6rem] flex items-center justify-between border-t border-dashed border-line-soft pt-4 font-medium text-[0.76rem] text-text-muted-2">
                  <span>{copy.count}</span>
                  <span>→</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
