import { Link } from "react-router";
import { getCategory, type FieldGroup } from "../../site.config.ts";
import type { Story } from "../lib/schema.ts";
import { compareStories } from "../lib/story-logic.ts";
import { StoryCard } from "./story-card.tsx";

/** How many stories one field's phone shelf shows. "See all" opens the rest. */
export const SHELF_CAP = 8;

/**
 * Phones only (`phone-only`): one group's heading, then one sideways shelf
 * per field in it, newest first. Desktop keeps the group carousel
 * (StoryRail). Cards load lazily, so the copy hidden on desktop fetches nothing.
 * They leave out the field: the shelf's heading already names it.
 */
export function FieldShelves({
  group,
  stories,
  leadSlug,
  newestDate,
}: {
  group: FieldGroup;
  stories: readonly Story[];
  leadSlug?: string;
  newestDate?: string;
}) {
  const shelves = group.slugs.flatMap((slug) => {
    const category = getCategory(slug);
    if (!category) return [];
    const all = stories.filter((story) => story.category === slug).sort(compareStories);
    const shown = all.filter((story) => story.slug !== leadSlug).slice(0, SHELF_CAP);
    return shown.length > 0 ? [{ category, total: all.length, shown }] : [];
  });
  if (shelves.length === 0) return null;

  return (
    <section className="block shelf-group phone-only" aria-labelledby={`${group.id}-shelves`}>
      <header className="shelf-group-head">
        <h2 id={`${group.id}-shelves`}>{group.label}</h2>
        <p>{group.description}</p>
      </header>
      {shelves.map(({ category, total, shown }) => (
        <div className="shelf" key={category.slug}>
          <div className="shelf-head">
            <h3 id={`shelf-${category.slug}`}>
              <span className="field-dot" style={{ background: category.color }} aria-hidden="true" />
              {category.label}
              <span className="shelf-count">
                {total}
                <span className="sr-only"> {total === 1 ? "story" : "stories"}</span>
              </span>
            </h3>
            <Link to={`/field/${category.slug}`} className="more-link">
              See all<span className="sr-only"> {category.label} stories</span>
            </Link>
          </div>
          <div className="rail compact" tabIndex={0} aria-labelledby={`shelf-${category.slug}`}>
            {shown.map((story) => (
              <StoryCard key={story.slug} story={story} newestDate={newestDate} showField={false} lazy />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
