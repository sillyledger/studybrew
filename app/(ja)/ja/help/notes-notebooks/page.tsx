import HelpTopicPage, { helpTopicMetadata } from "@/components/help/HelpTopicPage";

export const metadata = helpTopicMetadata("notes-notebooks", "ja");

export default function Page() {
  return <HelpTopicPage slug="notes-notebooks" locale="ja" />;
}
