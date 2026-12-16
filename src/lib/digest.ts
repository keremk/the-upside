import { addUtcDays } from "./dates.ts";

export type DatedItem = {
  date: string;
  slug: string;
};

export type DayGroup<T> = {
  date: string;
  items: T[];
};

export type WeekWindow = {
  start: string;
  end: string;
};

export type EditionSplit<T extends DatedItem> = {
  lead: T | null;
  days: DayGroup<T>[];
  earlier: T[];
  window: WeekWindow | null;
};

/** Seven days ending on the newest story, so a quiet week still has a digest. */
export function weekWindow(anchorIso: string): WeekWindow {
  return { start: addUtcDays(anchorIso, -6), end: anchorIso };
}

export function groupByDay<T extends DatedItem>(items: T[]): DayGroup<T>[] {
  const groups = new Map<string, T[]>();
  for (const item of items) {
    const list = groups.get(item.date) ?? [];
    list.push(item);
    groups.set(item.date, list);
  }
  return [...groups.entries()]
    .sort((a, b) => b[0].localeCompare(a[0]))
    .map(([date, grouped]) => ({ date, items: grouped }));
}

/** Homepage "This week" shows this many stories. The rest live on /week. */
export const WEEK_HOME_CAP = 15;

/**
 * Stories filed in the seven-day window, newest first.
 * The homepage omits the lead so it is not repeated under the headline.
 * /week includes the lead when its filing date falls in the window.
 */
export function storiesThisWeek<T extends DatedItem>(
  stories: readonly T[],
  leadSlug?: string,
  includeLead = false,
): T[] {
  const split = splitEdition(stories, leadSlug);
  if (!split.window) return [];
  const { start, end } = split.window;
  return stories.filter((story) => {
    if (story.date < start || story.date > end) return false;
    if (!includeLead && story.slug === split.lead?.slug) return false;
    return true;
  });
}

/**
 * `leadSlug` is the editor's homepage headline. Stories are newest-first.
 * The week is the seven days ending on the newest story, excluding the lead.
 * Anything older is `earlier` (category pages list those; the homepage does not).
 */
export function splitEdition<T extends DatedItem>(stories: readonly T[], leadSlug?: string): EditionSplit<T> {
  if (stories.length === 0) {
    return { lead: null, days: [], earlier: [], window: null };
  }
  const lead = stories.find((story) => story.slug === leadSlug) ?? stories[0];
  const window = weekWindow(stories[0].date);
  const rest = stories.filter((story) => story.slug !== lead.slug);
  const inWeek = rest.filter((story) => story.date >= window.start && story.date <= window.end);
  const earlier = rest.filter((story) => story.date < window.start);
  return { lead, days: groupByDay(inWeek), earlier, window };
}
