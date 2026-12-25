import type { Metadata } from "next";
import EchoRoomPage from "@/components/pages/EchoRoomPage";
import { getDict } from "@/lib/i18n";
import { pageAlternates } from "@/lib/i18n/metadata";

export const revalidate = 300;

const t = getDict("pt-BR").echoRoomPage;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: pageAlternates("/topics/echo-room", "pt-BR"),
};

export default function EchoRoom() {
  return <EchoRoomPage locale="pt-BR" />;
}
