import { notFound } from "next/navigation";

// Sends any unknown /zh/... URL to the not-found.tsx next to it (see app/(en)/[...missing]/page.tsx).
export default function Missing() {
  notFound();
}
