import type { CSSProperties } from "react";
import { Link, useParams } from "react-router";
import { ExternalLink } from "../components/external-link.tsx";
import { Prose } from "../components/prose.tsx";
import { SourceList } from "../components/sources.tsx";
import { StoryCard } from "../components/story-card.tsx";
import { StoryFigure } from "../components/story-figure.tsx";
import { VideoEmbed } from "../components/video-embed.tsx";
import { formatDate } from "../lib/dates.ts";
import { newestFilingDate } from "../lib/rank.ts";
import { profileFor } from "../lib/profiles.ts";
import type { Source } from "../lib/schema.ts";
import { keepHyphenatedWords, relatedStories } from "../lib/story-logic.ts";
import { getVisibleStories } from "../lib/catalog.ts";
import { getCategory, siteConfig } from "../../site.config.ts";
import { NotFoundPage } from "./not-found.tsx";
import { imgAttrs, SIZES } from "../lib/images.ts";

export function StoryPage() {
  const { slug } = useParams();
  const stories = getVisibleStories();
  const story = stories.find((item) => item.slug === slug);
  if (!story) return <NotFoundPage />;

  const related = relatedStories(stories, story);
  const newest = newestFilingDate(stories) ?? undefined;
  const category = getCategory(story.category);
  const quotes = story.sources.filter(
    (source): source is Extract<Source, { type: "x" }> => source.type === "x" && Boolean(source.text),
  );
  const pull = quotes.reduce<(typeof quotes)[number] | null>(
    (best, source) => ((source.text?.length ?? 0) > (best?.text?.length ?? 0) ? source : best),
    null,
  );

  return (
    <article className="story" style={{ "--field": category?.color ?? "#1d4ed8" } as CSSProperties}>
      {story.status === "sample" ? (
        <p className="sample-banner wrap" role="note">
          <strong>Sample.</strong> A design fixture, not original reporting by {siteConfig.name}.
        </p>
      ) : null}
      <StoryFigure story={story} priority />
      <div className="wrap story-sheet">
        <header className="story-head">
          <p className="meta-row">
            {category ? (
              <Link to={`/field/${category.slug}`} className="pill" style={{ background: category.color }}>
                {category.label}
              </Link>
            ) : null}
            <time dateTime={story.date}>{formatDate(story.date)}</time>
          </p>
          <h1>{story.title}</h1>
        </header>

        <div className="story-body">
          <div className="story-main">
            <p className="sentence">{keepHyphenatedWords(story.summary)}</p>
            {story.hero?.videoUrl && story.hero.videoTitle ? (
              <VideoEmbed url={story.hero.videoUrl} title={story.hero.videoTitle} />
            ) : null}

            <section className="story-part" aria-labelledby="what-happened">
              <h2 id="what-happened">What happened</h2>
              <Prose markdown={story.whatHappened} />
            </section>
            <section className="story-part why" aria-labelledby="why-it-matters">
              <h2 id="why-it-matters">Why it matters</h2>
              <Prose markdown={story.whyItMatters} />
            </section>

            {pull?.text ? (
              <blockquote className="pull">
                <p>{pull.text}</p>
                <footer>
                  <ExternalLink href={pull.url} what="quote">
                    {pull.name}, @{pull.handle}
                  </ExternalLink>
                </footer>
              </blockquote>
            ) : null}

            {story.body ? (
              <section className="story-part notes" aria-labelledby="notes">
                <h2 id="notes">Notes</h2>
                <Prose markdown={story.body} />
              </section>
            ) : null}
          </div>

          <aside className="story-aside" aria-label="People and sources">
            {story.people.length > 0 ? (
              <section className="story-people" aria-labelledby="story-people">
                <h2 id="story-people">People behind it</h2>
                <ul>
                  {story.people.map((person) => {
                    const avatar = profileFor(person.handle)?.avatar;
                    return (
                      <li key={person.handle}>
                        {avatar ? <img {...imgAttrs(avatar, SIZES.avatar)} alt="" className="avatar" /> : null}
                        <ExternalLink href={`https://x.com/${person.handle}`} what="person">
                          {person.name}
                        </ExternalLink>
                        <span className="handle-text">@{person.handle}</span>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ) : null}

            <section className="sources" aria-labelledby="sources">
              <h2 id="sources">Sources</h2>
              <p className="source-intro">Read these and judge the story yourself.</p>
              <SourceList sources={story.sources} pulledUrl={pull?.text ? pull.url : undefined} />
            </section>
          </aside>
        </div>

        {related.length > 0 ? (
          <section className="more" aria-labelledby="more-stories">
            <h2 id="more-stories">More stories</h2>
            <div className="more-grid">
              {related.map((item) => (
                <StoryCard key={item.slug} story={item} newestDate={newest} />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </article>
  );
}
