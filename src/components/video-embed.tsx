import type { Ref } from "react";
import { playbackEmbedUrl, remoteVideoPlayerPath, toEmbedUrl, videoSite } from "../lib/video.ts";

/** Pressing play removes the button, so keyboard focus moves to the player. */
function focusFrame(frame: HTMLIFrameElement | null) {
  frame?.focus();
}

function currentTheme(): "light" | "dark" {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

/** Native file player: fills the 16:9 hero like YouTube/Vimeo. Mounted under the poster before play. */
export function FileVideoPlayer({
  videoRef,
  title,
  fileUrl,
  fileUrlSmall,
  poster,
  active,
}: {
  videoRef?: Ref<HTMLVideoElement>;
  title: string;
  fileUrl: string;
  fileUrlSmall?: string;
  poster?: string;
  /** When false, the element stays in the DOM (for gesture-safe play) but is hidden under the poster. */
  active: boolean;
}) {
  return (
    <video
      ref={videoRef}
      className={active ? "story-video" : "story-video is-pending"}
      title={title}
      controls={active}
      playsInline
      preload="none"
      poster={poster}
      aria-hidden={active ? undefined : true}
    >
      <source src={remoteVideoPlayerPath(fileUrl)} type="video/mp4" />
      {fileUrlSmall ? <source src={remoteVideoPlayerPath(fileUrlSmall)} type="video/mp4" /> : null}
    </video>
  );
}

/** YouTube/Vimeo iframe, or X tweet-card iframe when there is no videoFileUrl. */
export function FrameVideoPlayer({ url, title }: { url: string; title: string }) {
  const embed = toEmbedUrl(url);
  if (!embed) return null;
  const site = videoSite(url);
  const src = playbackEmbedUrl(embed, currentTheme());
  return (
    <iframe
      ref={focusFrame}
      src={src}
      title={title}
      className={site === "X" ? "is-x-embed" : undefined}
      allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
      referrerPolicy="strict-origin-when-cross-origin"
    />
  );
}

/** The play button on the hero picture. */
export function PlayButton({ title, onPlay }: { title: string; onPlay: () => void }) {
  return (
    <button type="button" className="video-play" onClick={onPlay}>
      <span className="video-play-icon">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8 5.2v13.6a.8.8 0 0 0 1.2.7l11-6.8a.8.8 0 0 0 0-1.4l-11-6.8a.8.8 0 0 0-1.2.7Z" />
        </svg>
      </span>
      <span className="video-play-text">
        <strong>Watch the video</strong>
        <span>{title}</span>
      </span>
    </button>
  );
}
