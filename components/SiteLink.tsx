"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSearched } from "@/components/searchPrivacy";
import { useKidsPage } from "@/components/useKidsPage";
import { isKidsHref } from "@/lib/kids";

/**
 * The link for every internal page: use this, not next/link. A link into or out
 * of a kids page (lib/kids.ts) renders a plain <a>, so it is always a full page
 * load and Google's script is never still in memory on a kids page. The same goes
 * for links after a search on /stories (searchPrivacy.ts). Everything
 * else is a normal next/link, and so are the filters and paging inside one kids
 * page (same path, only the query changes).
 */
export default function SiteLink({
  href,
  scroll,
  children,
  ...rest
}: Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: string; scroll?: boolean }) {
  const pathname = usePathname();
  const onKids = useKidsPage(false);
  const searched = useSearched();
  const toKids = isKidsHref(href);
  const samePage = onKids && toKids && href.split(/[?#]/)[0] === pathname;
  if (searched || ((onKids || toKids) && !samePage)) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} scroll={scroll} {...rest}>
      {children}
    </Link>
  );
}
