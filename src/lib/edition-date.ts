/**
 * The day shown in the header.
 *
 * Latent Matinee (GoRenku/ai-films) sets that day to the newest
 * `discoveredAt` / `addedAt` across the catalogue, so adding an older work
 * still moves "Updated". Story `date` here is the day a piece was filed,
 * which for a backfill is often older than the day the file arrived.
 * The header uses whichever of those two days is later, and only for
 * stories the page actually lists.
 */
export function latestEditionDate(
  stories: readonly { date: string; slug: string }[],
  addedOn: ReadonlyMap<string, string> = new Map(),
): string | null {
  let latest: string | null = null;
  for (const story of stories) {
    const joined = addedOn.get(story.slug);
    for (const day of joined ? [story.date, joined] : [story.date]) {
      if (latest === null || day > latest) latest = day;
    }
  }
  return latest;
}
