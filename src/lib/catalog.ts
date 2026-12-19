import { visibleStories } from "./story-logic.ts";
import type { Story } from "./schema.ts";
import { storyStamp, type StoryStamp } from "./story-dates.ts";
import { editionDate, storyStamps, visibleStories as bundled } from "virtual:stories";

export function getVisibleStories(): Story[] {
  return visibleStories(bundled);
}

/** The header date: the latest day visible content was filed or added. */
export function getEditionDate(): string | null {
  return editionDate;
}

/** When a story went on the site and when it last changed (git), for structured data and the sitemap. */
export function getStoryStamp(story: Story): StoryStamp {
  return storyStamps[story.slug] ?? storyStamp(story.date);
}
