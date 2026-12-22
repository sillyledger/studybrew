import HelpTopicPage, { helpTopicMetadata } from "@/components/help/HelpTopicPage";

export const metadata = helpTopicMetadata("privacy-data", "fr");

export default function Page() {
  return <HelpTopicPage slug="privacy-data" locale="fr" />;
}
