import HelpTopicPage, { helpTopicMetadata } from "@/components/help/HelpTopicPage";

export const metadata = helpTopicMetadata("stories-audio", "zh-CN");

export default function Page() {
  return <HelpTopicPage slug="stories-audio" locale="zh-CN" />;
}
