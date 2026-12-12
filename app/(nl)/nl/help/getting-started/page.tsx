import HelpTopicPage, { helpTopicMetadata } from "@/components/help/HelpTopicPage";

export const metadata = helpTopicMetadata("getting-started", "nl");

export default function Page() {
  return <HelpTopicPage slug="getting-started" locale="nl" />;
}
