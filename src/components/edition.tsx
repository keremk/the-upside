import { Link } from "react-router";
import { formatSpan } from "../lib/dates.ts";
import { splitEdition } from "../lib/digest.ts";
import type { Story } from "../lib/schema.ts";
import { fieldRails, getCategory, type CategorySlug } from "../../site.config.ts";
import { EditorsNote } from "./editors-note.tsx";
import { EmailSignup } from "./email-signup.tsx";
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
  const edition = splitEdition(filtered);
  const category = active ? getCategory(active) : undefined;
  const week = edition.days.flatMap((day) => day.items);

  if (mode === "field") {
    return (
      <div className="wrap field-page">
        <header className="field-intro">
          <p className="kicker">Field</p>
          <h1>{category?.label}</h1>
          <p>{category?.description}</p>
        </header>
        {filtered.length === 0 ? (
          <p className="empty-field">Nothing in this field yet. The other fields are on the front page.</p>
        ) : (
          <div className="field-grid">
            {filtered.map((story) => (
              <StoryCard key={story.slug} story={story} />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <>
      <EditorsNote showingSamples={stories.some((story) => story.status === "sample")} />
      <div className="wrap home">
        {edition.lead ? <Lead story={edition.lead} /> : null}

        {week.length > 0 ? (
          <section className="block" aria-labelledby="week-heading">
            <div className="block-head">
              <h2 id="week-heading">This week</h2>
              <p>
                {edition.window
                  ? formatSpan(
                      week.reduce((earliest, story) => (story.date < earliest ? story.date : earliest), week[0].date),
                      week[0].date,
                    )
                  : null}
              </p>
            </div>
            <div className="bento">
              {week.map((story, index) => (
                <div key={story.slug} className={index % 3 === 0 ? "bento-item feature" : "bento-item"}>
                  <StoryCard story={story} />
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {fieldRails.map((rail) => {
          const items = stories.filter((story) => rail.slugs.includes(story.category));
          if (items.length === 0) return null;
          return <Rail key={rail.id} id={rail.id} label={rail.label} stories={items} />;
        })}

        {edition.earlier.length > 0 ? <Rail id="earlier" label="Earlier" stories={edition.earlier} /> : null}
      </div>
      <EmailSignup />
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
        ) : null}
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
      <div className="rail" tabIndex={0} aria-label={`${label} stories`}>
        {stories.map((story) => (
          <StoryCard key={story.slug} story={story} />
        ))}
      </div>
    </section>
  );
}
