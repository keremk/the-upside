import { useRef, useState } from "react";
import type { Story } from "../lib/schema.ts";
import { getCategory } from "../../site.config.ts";
import { CoverPlate } from "./cover-plate.tsx";
import { ExternalLink } from "./external-link.tsx";
import { FrameVideoPlayer, PlayButton, FileVideoPlayer } from "./video-embed.tsx";
import { imgAttrs, SIZES } from "../lib/images.ts";
import { isXStatusUrl, videoSite } from "../lib/video.ts";
import { track } from "../lib/analytics.ts";

/** The story's picture. When the story has a video, the picture is its poster and plays in place. */
export function StoryFigure({ story, priority = false }: { story: Story; priority?: boolean }) {
  const [playing, setPlaying] = useState(false);
  const fileVideoRef = useRef<HTMLVideoElement>(null);
  const hero = story.hero;
  const video = hero?.videoUrl && hero.videoTitle ? { url: hero.videoUrl, title: hero.videoTitle } : null;
  const fileUrl = hero?.videoFileUrl;
  const category = getCategory(story.category);
  const focus = hero?.focus ?? "center";
  const position = focus === "left" ? "left center" : focus === "top" ? "center top" : "center";

  const contain = Boolean(hero?.image) && hero?.fit === "contain" && !playing;
  const xCardFallback = Boolean(playing && video && !fileUrl && isXStatusUrl(video.url));

  function playFile() {
    setPlaying(true);
    track("video_played", {});
    // Play in the same user gesture: the <video> is already mounted under the poster.
    void fileVideoRef.current?.play().catch(() => {
      /* Controls remain if autoplay is blocked. */
    });
  }

  function playFrame() {
    setPlaying(true);
    track("video_played", {});
  }

  return (
    <figure className={contain ? "story-hero is-contain" : "story-hero"}>
      <div className={xCardFallback ? "story-hero-frame is-x-card" : "story-hero-frame"}>
        {video && fileUrl ? (
          <>
            <FileVideoPlayer
              videoRef={fileVideoRef}
              title={video.title}
              fileUrl={fileUrl}
              fileUrlSmall={hero?.videoFileUrlSmall}
              poster={hero?.image}
              active={playing}
            />
            {!playing && hero?.image ? (
              <img
                {...imgAttrs(hero.image, SIZES.hero)}
                alt={hero.alt ?? ""}
                className={hero.fit === "contain" ? "fit-contain" : undefined}
                style={{ objectPosition: position }}
                fetchPriority={priority ? "high" : "auto"}
              />
            ) : null}
            {!playing ? <PlayButton title={video.title} onPlay={playFile} /> : null}
          </>
        ) : video && playing ? (
          <FrameVideoPlayer url={video.url} title={video.title} />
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
        {video && !fileUrl && !playing ? (
          <PlayButton title={video.title} onPlay={playFrame} />
        ) : null}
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
