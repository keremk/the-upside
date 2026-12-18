import type { Story } from "../lib/schema.ts";
import { getCategory } from "../../site.config.ts";
import { CoverPlate } from "./cover-plate.tsx";
import { ExternalLink } from "./external-link.tsx";

export function StoryFigure({ story, priority = false }: { story: Story; priority?: boolean }) {
  const hero = story.hero;
  const category = getCategory(story.category);
  const focus = hero?.focus ?? "center";
  const position = focus === "left" ? "left center" : focus === "top" ? "center top" : "center";

  return (
    <figure className="story-hero">
      {hero?.image ? (
        <img
          src={hero.image}
          alt={hero.alt ?? ""}
          style={{ objectPosition: position }}
          fetchPriority={priority ? "high" : "auto"}
        />
      ) : (
        <CoverPlate title={story.title} color={category?.color ?? "#1a1410"} />
      )}
      {hero?.credit && hero.creditUrl ? (
        <figcaption className={hero.creditAt === "top" ? "credit-top" : undefined}>
          <ExternalLink href={hero.creditUrl} what="credit">{hero.credit}</ExternalLink>
          {hero.kind === "generated" ? <span> · Drawn for this story</span> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
