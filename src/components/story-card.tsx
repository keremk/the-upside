import type { CSSProperties } from "react";
import { Link } from "react-router";
import type { Story } from "../lib/schema.ts";
import { formatShortDate } from "../lib/dates.ts";
import { getCategory } from "../../site.config.ts";
import { CoverPlate } from "./cover-plate.tsx";
import { imgAttrs, SIZES } from "../lib/images.ts";

export function StoryCard({
  story,
  newestDate,
  lazy = false,
  showField = true,
}: {
  story: Story;
  newestDate?: string;
  /** Off on a field's own page, where every card would show the same field. */
  showField?: boolean;
  /** Load the image only when it nears the screen. Also keeps a hidden (display: none) card from fetching it. */
  lazy?: boolean;
}) {
  const category = getCategory(story.category);
  const focus = story.hero?.focus ?? "center";
  const position = focus === "left" ? "left center" : focus === "top" ? "center top" : "center";
  const isNew = newestDate !== undefined && story.date === newestDate;

  return (
    <Link to={`/stories/${story.slug}`} className="story-card">
      <span className="frame">
        {story.hero?.image ? (
          <img
            {...imgAttrs(story.hero.image, SIZES.card)}
            alt=""
            className={story.hero.fit === "contain" ? "fit-contain" : undefined}
            style={{ objectPosition: position }}
            loading={lazy ? "lazy" : undefined}
          />
        ) : (
          <CoverPlate title={story.title} color={category?.color ?? "#1a1410"} />
        )}
        {story.hero?.credit ? (
          <span className={story.hero.creditAt === "top" ? "shot-credit credit-top" : "shot-credit"}>
            {story.hero.credit}
          </span>
        ) : null}
      </span>
      <span className="card-copy">
        <span className="card-meta">
          {category && showField ? (
            <span className="card-field" style={{ "--cat": category.color } as CSSProperties}>
              {category.label}
            </span>
          ) : null}
          {isNew ? (
            <span className="fresh">New</span>
          ) : (
            <time dateTime={story.date} className="card-date">
              {formatShortDate(story.date)}
            </time>
          )}
        </span>
        <span className="card-title">{story.title}</span>
        <span className="card-hook">{story.summary}</span>
      </span>
    </Link>
  );
}
