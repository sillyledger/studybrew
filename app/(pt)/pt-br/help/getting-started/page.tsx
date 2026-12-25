import HelpTopicPage, { helpTopicMetadata } from "@/components/help/HelpTopicPage";

export const metadata = helpTopicMetadata("getting-started", "pt-BR");

export default function Page() {
  return <HelpTopicPage slug="getting-started" locale="pt-BR" />;
}
