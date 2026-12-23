import HelpTopicPage, { helpTopicMetadata } from "@/components/help/HelpTopicPage";

export const metadata = helpTopicMetadata("stories-audio", "ko");

export default function Page() {
  return <HelpTopicPage slug="stories-audio" locale="ko" />;
}
