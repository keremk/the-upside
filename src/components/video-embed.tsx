import { useState } from "react";
import { track } from "../lib/analytics.ts";
import { toEmbedUrl } from "../lib/video.ts";
import { ExternalLink } from "./external-link.tsx";

export function VideoEmbed({ url, title }: { url: string; title: string }) {
  const embed = toEmbedUrl(url);
  const [playing, setPlaying] = useState(false);
  if (!embed) return null;

  return (
    <div>
      {playing ? (
        <div className="video-frame">
          <iframe
            src={`${embed}?autoplay=1`}
            title={title}
            allow="autoplay; fullscreen; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      ) : (
        <button type="button" className="video-poster" onClick={() => {
            setPlaying(true);
            track("video_played", {});
          }}>
          <span className="play-kicker">Play the film</span>
          <strong>{title}</strong>
        </button>
      )}
      <p className="video-note">
        Film from the original source.{" "}
        <ExternalLink href={url} what="video">
          Watch on the source site
        </ExternalLink>
      </p>
    </div>
  );
}
