import HelpTopicPage, { helpTopicMetadata } from "@/components/help/HelpTopicPage";

export const metadata = helpTopicMetadata("notes-notebooks", "pt-BR");

export default function Page() {
  return <HelpTopicPage slug="notes-notebooks" locale="pt-BR" />;
}
