import HelpTopicPage, { helpTopicMetadata } from "@/components/help/HelpTopicPage";

export const metadata = helpTopicMetadata("privacy-data", "pt-BR");

export default function Page() {
  return <HelpTopicPage slug="privacy-data" locale="pt-BR" />;
}
