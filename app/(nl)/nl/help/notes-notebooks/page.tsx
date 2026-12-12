import HelpTopicPage, { helpTopicMetadata } from "@/components/help/HelpTopicPage";

export const metadata = helpTopicMetadata("notes-notebooks", "nl");

export default function Page() {
  return <HelpTopicPage slug="notes-notebooks" locale="nl" />;
}
