import HelpTopicPage, { helpTopicMetadata } from "@/components/help/HelpTopicPage";

export const metadata = helpTopicMetadata("words-review", "zh-TW");

export default function Page() {
  return <HelpTopicPage slug="words-review" locale="zh-TW" />;
}
