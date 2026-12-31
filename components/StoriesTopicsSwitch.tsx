import Link from "@/components/SiteLink";
import { getDict, localizeHref } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

// Small two-option switch between the Stories hub and the new Topics hub.
// The current page is the filled pill; the other one is a link.
export default function StoriesTopicsSwitch({
  locale,
  active,
  className = "",
}: {
  locale: Locale;
  active: "stories" | "topics";
  className?: string;
}) {
  const t = getDict(locale).topics;
  const items = [
    { key: "stories" as const, href: "/stories", label: t.switchStories },
    { key: "topics" as const, href: "/topics", label: t.switchTopics },
  ];
  return (
    <nav aria-label={`${t.switchStories} / ${t.switchTopics}`} className={`inline-flex rounded-full border border-line bg-panel-2 p-1 ${className}`}>
      {items.map((item) =>
        item.key === active ? (
          <span
            key={item.key}
            aria-current="page"
            className="rounded-full bg-text-primary px-4 py-1.5 text-[0.82rem] font-semibold text-background"
          >
            {item.label}
          </span>
        ) : (
          <Link
            key={item.key}
            href={localizeHref(locale, item.href)}
            className="rounded-full px-4 py-1.5 text-[0.82rem] font-medium text-text-muted transition-colors hover:text-text-primary"
          >
            {item.label}
          </Link>
        )
      )}
    </nav>
  );
}
