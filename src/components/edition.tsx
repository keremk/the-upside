import { Fragment, type CSSProperties } from "react";
import { Link } from "react-router";
import { bentoClass, bentoRole } from "../lib/bento.ts";
import { formatShortDate, formatSpan } from "../lib/dates.ts";
import { splitEdition, storiesThisWeek, WEEK_HOME_CAP } from "../lib/digest.ts";
import { edition } from "../lib/edition.ts";
import { featureGroup, GROUP_FEATURE_CAP, newestFilingDate } from "../lib/rank.ts";
import { compareStories, keepHyphenatedWords } from "../lib/story-logic.ts";
import type { Story } from "../lib/schema.ts";
import { fieldGroups, getCategory, type CategorySlug } from "../../site.config.ts";
import { EditorsNote } from "./editors-note.tsx";
import { CategoryPeople } from "./category-people.tsx";
import { CoverPlate } from "./cover-plate.tsx";
import { FieldShelves } from "./field-shelves.tsx";
import { StoryCard } from "./story-card.tsx";
import { StoryRail } from "./story-rail.tsx";
import { imgAttrs, SIZES } from "../lib/images.ts";

export function Edition({
  stories,
  active,
  mode,
}: {
  stories: readonly Story[];
  active?: CategorySlug;
  mode: "home" | "field";
}) {
  const newest = newestFilingDate(stories) ?? undefined;
  const filtered = active
    ? stories.filter((story) => story.category === active).slice().sort(compareStories)
    : stories;
  const split = splitEdition(stories, edition.lead);
  const category = active ? getCategory(active) : undefined;
  const week = storiesThisWeek(stories, edition.lead, false);
  const shown = week.slice(0, WEEK_HOME_CAP);

  if (mode === "field" && active) {
    return (
      <div className="wrap field-page">
        <header className="field-intro">
          <p className="kicker desk-only">Field</p>
          <Link to="/fields" className="back-chip phone-only">
            <span aria-hidden="true">‹</span> All fields
          </Link>
          <h1>{category?.label}</h1>
          <p>{category?.description}</p>
        </header>
        <CategoryPeople category={active} />
        {filtered.length === 0 ? (
          <p className="empty-field">Nothing in this field yet.</p>
        ) : (
          <section className="field-stories" aria-labelledby="field-stories">
            <div className="block-head">
              <h2 id="field-stories">Stories</h2>
              <p className="field-count">
                {filtered.length} {filtered.length === 1 ? "story" : "stories"}, newest first
              </p>
            </div>
            <div className="field-grid">
              {filtered.map((story) => (
                <StoryCard key={story.slug} story={story} newestDate={newest} showField={false} />
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  const weekSpan =
    week.length > 0
      ? formatSpan(
          week.reduce((earliest, story) => (story.date < earliest ? story.date : earliest), week[0].date),
          week[0].date,
        )
      : null;

  return (
    <>
      <EditorsNote showingSamples={stories.some((story) => story.status === "sample")} />
      <div className="wrap home">
        {split.lead ? <Lead story={split.lead} newestDate={newest} /> : null}

        {shown.length > 0 ? (
          <section className="block" aria-labelledby="week-heading">
            <div className="block-head">
              <div>
                <h2 id="week-heading">This week</h2>
                <p>{weekSpan}</p>
              </div>
              <Link to="/week" className="more-link">
                More<span className="sr-only"> stories from this week</span>
              </Link>
            </div>
            <div className={shown.length % 2 === 1 ? "bento odd" : "bento"}>
              {shown.map((story, index) => (
                <div key={story.slug} className={bentoClass(bentoRole(index, shown.length))}>
                  <StoryCard story={story} newestDate={newest} />
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {fieldGroups.map((group) => {
          const items = featureGroup(
            stories,
            group.slugs,
            newest ?? stories[0]?.date ?? "",
            GROUP_FEATURE_CAP,
            split.lead?.slug,
          );
          if (items.length === 0) return null;
          return (
            <Fragment key={group.id}>
              <div className="desk-only">
                <StoryRail
                  id={group.id}
                  label={group.label}
                  stories={items}
                  newestDate={newest}
                  aside={
                    <>
                      <p>{group.description}</p>
                      <GroupLinks slugs={group.slugs} />
                    </>
                  }
                />
              </div>
              <FieldShelves group={group} stories={stories} leadSlug={split.lead?.slug} newestDate={newest} />
            </Fragment>
          );
        })}
      </div>
    </>
  );
}

function GroupLinks({ slugs }: { slugs: readonly CategorySlug[] }) {
  return (
    <ul className="group-links">
      {slugs.map((slug) => {
        const category = getCategory(slug);
        if (!category) return null;
        return (
          <li key={slug}>
            <Link to={`/field/${slug}`}>{category.label}</Link>
          </li>
        );
      })}
    </ul>
  );
}

function Lead({ story, newestDate }: { story: Story; newestDate?: string }) {
  const category = getCategory(story.category);
  const focus = story.hero?.focus ?? "center";
  const position = focus === "left" ? "left center" : focus === "top" ? "center top" : "center";
  const isNew = newestDate !== undefined && story.date === newestDate;

  return (
    <article className="lead">
      <Link to={`/stories/${story.slug}`} className="lead-media">
        {story.hero?.image ? (
          <img
            {...imgAttrs(story.hero.image, SIZES.hero)}
            alt={story.hero.alt ?? ""}
            className={story.hero.fit === "contain" ? "fit-contain" : undefined}
            style={{ objectPosition: position }}
            fetchPriority="high"
          />
        ) : (
          <CoverPlate title={story.title} color={category?.color ?? "#1a1410"} />
        )}
        {story.hero?.credit ? (
          <span className={story.hero.creditAt === "top" ? "shot-credit credit-top" : "shot-credit"}>
            {story.hero.credit}
          </span>
        ) : null}
      </Link>
      <div className="lead-copy">
        <p className="lead-kicker">
          {category ? (
            <Link
              to={`/field/${category.slug}`}
              className="lead-field"
              style={{ "--cat": category.color } as CSSProperties}
            >
              {category.label}
            </Link>
          ) : null}
          {isNew ? (
            <span className="lead-new">New</span>
          ) : (
            <time dateTime={story.date}>{formatShortDate(story.date)}</time>
          )}
        </p>
        <h1>
          <Link to={`/stories/${story.slug}`}>{story.title}</Link>
        </h1>
        <div className="lead-body">
          <p className="sentence">{keepHyphenatedWords(story.summary)}</p>
          <Link to={`/stories/${story.slug}`} className="lead-go">
            Read the story
          </Link>
        </div>
      </div>
    </article>
  );
}
