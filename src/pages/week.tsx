import { StoryCard } from "../components/story-card.tsx";
import { getVisibleStories } from "../lib/catalog.ts";
import { formatSpan } from "../lib/dates.ts";
import { splitEdition, storiesThisWeek } from "../lib/digest.ts";
import { edition } from "../lib/edition.ts";
import { newestFilingDate } from "../lib/rank.ts";

export function WeekPage() {
  const stories = getVisibleStories();
  const split = splitEdition(stories, edition.lead);
  const week = storiesThisWeek(stories, edition.lead, true);
  const newest = newestFilingDate(stories) ?? undefined;
  const span =
    split.window && week.length > 0
      ? formatSpan(
          week.reduce((earliest, story) => (story.date < earliest ? story.date : earliest), week[0].date),
          week[0].date,
        )
      : null;

  return (
    <div className="wrap field-page">
      <header className="field-intro">
        <p className="kicker">This week</p>
        <h1>All of this week</h1>
        <p>
          {span ? `${span}. ` : null}
          {week.length} {week.length === 1 ? "story" : "stories"}, newest first.
        </p>
      </header>
      {week.length === 0 ? (
        <p className="empty-field">Nothing filed in this window yet.</p>
      ) : (
        <div className="field-grid">
          {week.map((story) => (
            <StoryCard key={story.slug} story={story} newestDate={newest} />
          ))}
        </div>
      )}
    </div>
  );
}
