import HelpTopicPage, { helpTopicMetadata } from "@/components/help/HelpTopicPage";

export const metadata = helpTopicMetadata("words-review", "fr");

export default function Page() {
  return <HelpTopicPage slug="words-review" locale="fr" />;
}
