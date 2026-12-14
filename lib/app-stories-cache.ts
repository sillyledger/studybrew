// Every fetch of the app's public story API (lib/echo-room.ts,
// lib/stories-list.ts, lib/public-story.ts) carries this tag, so
// /api/revalidate-stories can drop them all at once after a Studio Update.
export const APP_STORIES_TAG = "app-stories";
