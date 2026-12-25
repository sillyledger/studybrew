import HelpTopicPage, { helpTopicMetadata } from "@/components/help/HelpTopicPage";

export const metadata = helpTopicMetadata("account-plans", "pt-BR");

export default function Page() {
  return <HelpTopicPage slug="account-plans" locale="pt-BR" />;
}
