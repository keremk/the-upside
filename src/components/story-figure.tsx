import type { Story } from "../lib/schema.ts";
import { getCategory } from "../../site.config.ts";
import { CoverPlate } from "./cover-plate.tsx";
import { ExternalLink } from "./external-link.tsx";
import { imgAttrs, SIZES } from "../lib/images.ts";

export function StoryFigure({ story, priority = false }: { story: Story; priority?: boolean }) {
  const hero = story.hero;
  const category = getCategory(story.category);
  const focus = hero?.focus ?? "center";
  const position = focus === "left" ? "left center" : focus === "top" ? "center top" : "center";

  return (
    <figure className={hero?.image && hero.fit === "contain" ? "story-hero is-contain" : "story-hero"}>
      <div className="story-hero-frame">
        {hero?.image ? (
          <img
            {...imgAttrs(hero.image, SIZES.hero)}
            alt={hero.alt ?? ""}
            className={hero.fit === "contain" ? "fit-contain" : undefined}
            style={{ objectPosition: position }}
            fetchPriority={priority ? "high" : "auto"}
          />
        ) : (
          <CoverPlate title={story.title} color={category?.color ?? "#1a1410"} />
        )}
      </div>
      {hero?.credit && hero.creditUrl ? (
        <figcaption>
          <ExternalLink href={hero.creditUrl} what="credit">{hero.credit}</ExternalLink>
          {hero.kind === "generated" ? <span> · Drawn for this story</span> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
