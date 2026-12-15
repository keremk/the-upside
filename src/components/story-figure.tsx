import type { Story } from "../lib/schema.ts";
import { ExternalLink } from "./external-link.tsx";

export function StoryFigure({ story, priority = false }: { story: Story; priority?: boolean }) {
  const hero = story.hero;
  if (!hero?.image) return null;
  const focus = hero.focus ?? "center";
  const position = focus === "left" ? "left center" : focus === "top" ? "center top" : "center";

  return (
    <figure className="story-hero">
      <img
        src={hero.image}
        alt={hero.alt ?? ""}
        style={{ objectPosition: position }}
        fetchPriority={priority ? "high" : "auto"}
      />
      {hero.credit && hero.creditUrl ? (
        <figcaption>
          <ExternalLink href={hero.creditUrl}>{hero.credit}</ExternalLink>
          {hero.kind === "generated" ? <span> · Drawn for this story</span> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
