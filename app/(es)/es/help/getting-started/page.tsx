import HelpTopicPage, { helpTopicMetadata } from "@/components/help/HelpTopicPage";

export const metadata = helpTopicMetadata("getting-started", "es");

export default function Page() {
  return <HelpTopicPage slug="getting-started" locale="es" />;
}
