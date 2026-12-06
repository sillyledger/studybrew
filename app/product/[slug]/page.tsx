import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import ComingSoonCard from "@/components/ComingSoonCard";
import { PRODUCT_ITEMS } from "@/lib/site-menus";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCT_ITEMS.map((item) => ({ slug: item.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = PRODUCT_ITEMS.find((i) => i.slug === slug);
  if (!item) return {};
  return { title: `${item.title} | Study Brew`, description: item.description };
}

export default async function FeaturePage({ params }: Props) {
  const { slug } = await params;
  const item = PRODUCT_ITEMS.find((i) => i.slug === slug);
  if (!item) notFound();
  return (
    <PageShell title={item.title} line={item.line}>
      <ComingSoonCard />
    </PageShell>
  );
}
