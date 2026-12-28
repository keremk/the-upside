import { track } from "../lib/analytics.ts";
import { toEmbedUrl } from "../lib/video.ts";

/** Pressing play removes the button, so keyboard focus moves to the player. */
function focusOnMount(frame: HTMLIFrameElement | null) {
  frame?.focus();
}

/** The YouTube or Vimeo player. Render it only after the reader presses play. */
export function VideoPlayer({ url, title }: { url: string; title: string }) {
  const embed = toEmbedUrl(url);
  if (!embed) return null;
  return (
    <iframe
      ref={focusOnMount}
      src={`${embed}?autoplay=1`}
      title={title}
      allow="autoplay; fullscreen; picture-in-picture"
      referrerPolicy="strict-origin-when-cross-origin"
    />
  );
}

/** The play button on the hero picture. */
export function PlayButton({ title, onPlay }: { title: string; onPlay: () => void }) {
  return (
    <button
      type="button"
      className="video-play"
      onClick={() => {
        onPlay();
        track("video_played", {});
      }}
    >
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
