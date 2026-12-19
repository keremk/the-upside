import type { CategorySlug } from "../../site.config.ts";
import { daysBetween } from "./dates.ts";
import { compareStories } from "./story-logic.ts";
import type { Story } from "./schema.ts";

/** How many stories a homepage group carousel features. */
export const GROUP_FEATURE_CAP = 8;

/**
 * Importance, from signals already on the story. No hand-set score.
 *
 * A paper is the strongest evidence this site accepts, so it carries the
 * most weight. A lab write-up counts when there is no paper. Extra sources
 * mean more than one account. A named person gives the reader someone to
 * follow. A photograph of the work counts more than a drawn cover.
 */
export function importanceScore(story: Story): number {
  const papers = story.sources.some((source) => source.type === "paper");
  const blogs = story.sources.some((source) => source.type === "blog");
  let score = 0;
  if (papers) score += 36;
  else if (blogs) score += 16;
  score += Math.min(3, Math.max(0, story.sources.length - 1)) * 8;
  if (story.people.length > 0) score += 12;
  if (story.hero?.kind === "photo") score += 8;
  return score;
}

/**
 * Recency against the newest filing date on the site.
 * 45 on that day, minus 3 for each day older, and 0 after 15 days.
 * Uses the filing `date`, so a story moves the page when it is filed.
 */
export function recencyScore(storyDate: string, newestDate: string): number {
  const days = Math.max(0, daysBetween(newestDate, storyDate));
  return Math.max(0, 45 - days * 3);
}

export function storyRank(story: Story, newestDate: string): number {
  return importanceScore(story) + recencyScore(story.date, newestDate);
}

export function newestFilingDate(stories: readonly { date: string }[]): string | null {
  let newest: string | null = null;
  for (const story of stories) {
    if (newest === null || story.date > newest) newest = story.date;
  }
  return newest;
}

/**
 * Stories filed on the newest day (the ones a card marks "New") come first,
 * then by rank. A thin new story still leads an older one with more behind it.
 */
function byRank(newestDate: string) {
  return (a: Story, b: Story) => {
    const aNew = a.date === newestDate;
    const bNew = b.date === newestDate;
    if (aNew !== bNew) return aNew ? -1 : 1;
    const byScore = storyRank(b, newestDate) - storyRank(a, newestDate);
    if (byScore !== 0) return byScore;
    return compareStories(a, b);
  };
}

/**
 * Stories to feature in one homepage group.
 * The lead is left out; it already leads the page.
 * Every category in the group that still has a story gets a slot first,
 * so a quiet field is not crowded out. Remaining slots go to the next
 * highest ranks. The row is then ordered: new stories first, then by rank.
 */
export function featureGroup(
  stories: readonly Story[],
  slugs: readonly CategorySlug[],
  newestDate: string,
  limit = GROUP_FEATURE_CAP,
  excludeSlug?: string,
): Story[] {
  const pool = stories.filter(
    (story) => slugs.includes(story.category) && story.slug !== excludeSlug,
  );
  const ranked = [...pool].sort(byRank(newestDate));
  const picked: Story[] = [];
  const seen = new Set<string>();

  for (const slug of slugs) {
    if (picked.length >= limit) break;
    const best = ranked.find((story) => story.category === slug);
    if (!best || seen.has(best.slug)) continue;
    picked.push(best);
    seen.add(best.slug);
  }

  for (const story of ranked) {
    if (picked.length >= limit) break;
    if (seen.has(story.slug)) continue;
    picked.push(story);
    seen.add(story.slug);
  }

  return picked.sort(byRank(newestDate));
}
