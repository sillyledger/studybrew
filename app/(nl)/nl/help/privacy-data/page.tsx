import HelpTopicPage, { helpTopicMetadata } from "@/components/help/HelpTopicPage";

export const metadata = helpTopicMetadata("privacy-data", "nl");

export default function Page() {
  return <HelpTopicPage slug="privacy-data" locale="nl" />;
}
