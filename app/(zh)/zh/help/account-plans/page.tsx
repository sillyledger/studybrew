import HelpTopicPage, { helpTopicMetadata } from "@/components/help/HelpTopicPage";

export const metadata = helpTopicMetadata("account-plans", "zh-CN");

export default function Page() {
  return <HelpTopicPage slug="account-plans" locale="zh-CN" />;
}
