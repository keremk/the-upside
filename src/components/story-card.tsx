import { Link } from "react-router";
import type { Story } from "../lib/schema.ts";
import { getCategory } from "../../site.config.ts";
import { CoverPlate } from "./cover-plate.tsx";

export function StoryCard({ story }: { story: Story }) {
  const category = getCategory(story.category);
  const focus = story.hero?.focus ?? "center";
  const position = focus === "left" ? "left center" : focus === "top" ? "center top" : "center";

  return (
    <Link to={`/stories/${story.slug}`} className="story-card">
      <span className="frame">
        {story.hero?.image ? (
          <img src={story.hero.image} alt="" style={{ objectPosition: position }} />
        ) : (
          <CoverPlate title={story.title} color={category?.color ?? "#1a1410"} />
        )}
        {story.hero?.credit ? <span className="shot-credit">{story.hero.credit}</span> : null}
      </span>
      <span className="card-copy">
        {category ? (
          <span className="pill" style={{ background: category.color }}>
            {category.label}
          </span>
        ) : null}
        <span className="card-title">{story.title}</span>
        <span className="card-hook">{story.summary}</span>
      </span>
    </Link>
  );
}
