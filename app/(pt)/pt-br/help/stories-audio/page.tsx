import HelpTopicPage, { helpTopicMetadata } from "@/components/help/HelpTopicPage";

export const metadata = helpTopicMetadata("stories-audio", "pt-BR");

export default function Page() {
  return <HelpTopicPage slug="stories-audio" locale="pt-BR" />;
}
