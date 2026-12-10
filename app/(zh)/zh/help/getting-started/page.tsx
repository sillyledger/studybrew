import HelpTopicPage, { helpTopicMetadata } from "@/components/help/HelpTopicPage";

export const metadata = helpTopicMetadata("getting-started", "zh-CN");

export default function Page() {
  return <HelpTopicPage slug="getting-started" locale="zh-CN" />;
}
