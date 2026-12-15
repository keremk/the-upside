import { Link } from "react-router";
import { bentoClass, bentoRole } from "../lib/bento.ts";
import { formatSpan } from "../lib/dates.ts";
import { splitEdition } from "../lib/digest.ts";
import { edition } from "../lib/edition.ts";
import type { Story } from "../lib/schema.ts";
import { fieldRails, getCategory, type CategorySlug } from "../../site.config.ts";
import { EditorsNote } from "./editors-note.tsx";
import { CategoryPeople } from "./category-people.tsx";
import { CoverPlate } from "./cover-plate.tsx";
import { StoryCard } from "./story-card.tsx";

export function Edition({
  stories,
  active,
  mode,
}: {
  stories: readonly Story[];
  active?: CategorySlug;
  mode: "home" | "field";
}) {
  const filtered = active ? stories.filter((story) => story.category === active) : stories;
  const split = splitEdition(stories, edition.lead);
  const category = active ? getCategory(active) : undefined;
  const week = split.days.flatMap((day) => day.items);
  const rails = stories.filter((story) => story.slug !== split.lead?.slug);

  if (mode === "field" && active) {
    return (
      <div className="wrap field-page">
        <header className="field-intro">
          <p className="kicker">Field</p>
          <h1>{category?.label}</h1>
          <p>{category?.description}</p>
        </header>
        <CategoryPeople category={active} />
        {filtered.length === 0 ? (
          <p className="empty-field">Nothing in this field yet.</p>
        ) : (
          <Rail id="field-stories" label="Stories" stories={filtered} />
        )}
      </div>
    );
  }

  return (
    <>
      <EditorsNote showingSamples={stories.some((story) => story.status === "sample")} />
      <div className="wrap home">
        {split.lead ? <Lead story={split.lead} /> : null}

        {week.length > 0 ? (
          <section className="block" aria-labelledby="week-heading">
            <div className="block-head">
              <h2 id="week-heading">This week</h2>
              <p>
                {split.window
                  ? formatSpan(
                      week.reduce((earliest, story) => (story.date < earliest ? story.date : earliest), week[0].date),
                      week[0].date,
                    )
                  : null}
              </p>
            </div>
            <div className={week.length % 2 === 1 ? "bento odd" : "bento"}>
              {week.map((story, index) => (
                <div key={story.slug} className={bentoClass(bentoRole(index, week.length))}>
                  <StoryCard story={story} />
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {fieldRails.map((rail) => {
          const items = rails.filter((story) => rail.slugs.includes(story.category));
          if (items.length === 0) return null;
          return <Rail key={rail.id} id={rail.id} label={rail.label} stories={items} />;
        })}
      </div>
    </>
  );
}

function Lead({ story }: { story: Story }) {
  const category = getCategory(story.category);
  const focus = story.hero?.focus ?? "center";
  const position = focus === "left" ? "left center" : focus === "top" ? "center top" : "center";

  return (
    <article className="lead">
      <Link to={`/stories/${story.slug}`} className="lead-media">
        {story.hero?.image ? (
          <img src={story.hero.image} alt={story.hero.alt ?? ""} style={{ objectPosition: position }} fetchPriority="high" />
        ) : (
          <CoverPlate title={story.title} color={category?.color ?? "#1a1410"} />
        )}
        {story.hero?.credit ? <span className="shot-credit">{story.hero.credit}</span> : null}
      </Link>
      <div className="lead-copy">
        {category ? (
          <Link to={`/field/${category.slug}`} className="pill" style={{ background: category.color }}>
            {category.label}
          </Link>
        ) : null}
        <h1>
          <Link to={`/stories/${story.slug}`}>{story.title}</Link>
        </h1>
        <p className="sentence">{story.summary}</p>
        <Link to={`/stories/${story.slug}`} className="go">
          Read the story
        </Link>
      </div>
    </article>
  );
}

function Rail({ id, label, stories }: { id: string; label: string; stories: readonly Story[] }) {
  return (
    <section className="block" aria-labelledby={`${id}-heading`}>
      <div className="block-head">
        <h2 id={`${id}-heading`}>{label}</h2>
        <p>
          {stories.length} {stories.length === 1 ? "story" : "stories"}
        </p>
      </div>
      <div className="rail" tabIndex={0} aria-label={`${label}, newest first`}>
        {stories.map((story) => (
          <StoryCard key={story.slug} story={story} />
        ))}
      </div>
    </section>
  );
}
