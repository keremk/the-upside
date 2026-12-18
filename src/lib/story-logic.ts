import { siteConfig } from "../../site.config.ts";
import type { Story, StoryStatus } from "./schema.ts";

/**
 * A story file is on the site when it is published.
 * Samples are design fixtures and stay off while `includeSamples` is false.
 * There is no draft status: a file in content/stories is not a private copy.
 */
export function isListed(status: StoryStatus, includeSamples: boolean = siteConfig.includeSamples): boolean {
  if (status === "published") return true;
  if (status === "sample") return includeSamples;
  return false;
}

export function compareStories(a: Story, b: Story): number {
  const byDate = b.date.localeCompare(a.date);
  if (byDate !== 0) return byDate;
  const byOriginal = (b.originalDate ?? b.date).localeCompare(a.originalDate ?? a.date);
  if (byOriginal !== 0) return byOriginal;
  return a.title.localeCompare(b.title);
}

export function visibleStories(stories: readonly Story[], includeSamples: boolean = siteConfig.includeSamples): Story[] {
  return stories.filter((story) => isListed(story.status, includeSamples));
}

export function relatedStories(stories: readonly Story[], current: Story, count = 3): Story[] {
  const others = stories.filter((story) => story.slug !== current.slug);
  const differentField = others.filter((story) => story.category !== current.category);
  const sameField = others.filter((story) => story.category === current.category);
  return [...differentField, ...sameField].slice(0, count);
}

/**
 * Joins a number to the word after its hyphen ("20-watt") with a word joiner,
 * so a summary never breaks the line between the two.
 */
export function keepHyphenatedWords(text: string): string {
  return text.replace(/(\d)-(?=\p{L})/gu, "$1-\u2060");
}
