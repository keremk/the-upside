import { useState } from "react";
import type { Story } from "../lib/schema.ts";
import { getCategory } from "../../site.config.ts";
import { CoverPlate } from "./cover-plate.tsx";
import { ExternalLink } from "./external-link.tsx";
import { PlayButton, VideoPlayer } from "./video-embed.tsx";
import { imgAttrs, SIZES } from "../lib/images.ts";
import { videoSite } from "../lib/video.ts";

/** The story's picture. When the story has a video, the picture is its poster and plays in place. */
export function StoryFigure({ story, priority = false }: { story: Story; priority?: boolean }) {
  const [playing, setPlaying] = useState(false);
  const hero = story.hero;
  const video = hero?.videoUrl && hero.videoTitle ? { url: hero.videoUrl, title: hero.videoTitle } : null;
  const category = getCategory(story.category);
  const focus = hero?.focus ?? "center";
  const position = focus === "left" ? "left center" : focus === "top" ? "center top" : "center";

  const contain = Boolean(hero?.image) && hero?.fit === "contain" && !playing;

  return (
    <figure className={contain ? "story-hero is-contain" : "story-hero"}>
      <div className="story-hero-frame">
        {video && playing ? (
          <VideoPlayer {...video} />
        ) : hero?.image ? (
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
        {video && !playing ? <PlayButton title={video.title} onPlay={() => setPlaying(true)} /> : null}
      </div>
      {video || (hero?.credit && hero.creditUrl) ? (
        <figcaption>
          {hero?.credit && hero.creditUrl ? (
            <span>
              {video ? "Picture: " : null}
              <ExternalLink href={hero.creditUrl} what="credit">{hero.credit}</ExternalLink>
              {hero.kind === "generated" ? " · Drawn for this story" : null}
            </span>
          ) : null}
          {video ? (
            <ExternalLink href={video.url} what="video">
              Watch on {videoSite(video.url)}
            </ExternalLink>
          ) : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
