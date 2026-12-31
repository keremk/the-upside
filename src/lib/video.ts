const YOUTUBE_ID = /^[\w-]{6,}$/;
const TWEET_ID = /^\d{5,20}$/;

export type VideoSite = "YouTube" | "Vimeo" | "X";

function parseHttps(input: string): URL | null {
  let url: URL;
  try {
    url = new URL(input);
  } catch {
    return null;
  }
  if (url.protocol !== "https:") return null;
  return url;
}

function hostOf(url: URL): string {
  return url.hostname.toLowerCase().replace(/^www\./, "");
}

/** True when the URL is an X/Twitter status page (used for Watch on X and fallback embeds). */
export function isXStatusUrl(input: string): boolean {
  const url = parseHttps(input);
  if (!url) return false;
  const host = hostOf(url);
  if (
    host !== "x.com" &&
    host !== "twitter.com" &&
    host !== "mobile.x.com" &&
    host !== "mobile.twitter.com"
  ) {
    return false;
  }
  const parts = url.pathname.split("/").filter(Boolean);
  const statusIndex = parts.indexOf("status");
  const id = statusIndex >= 0 ? parts[statusIndex + 1] : undefined;
  return Boolean(id && TWEET_ID.test(id));
}

/** Direct MP4 (or similar) file URLs we allow in hero.videoFileUrl. */
export function isVideoFileUrl(input: string): boolean {
  const url = parseHttps(input);
  if (!url) return false;
  const host = hostOf(url);
  // X/Twitter CDN for amplify videos, plus ordinary https MP4s from the same host pattern.
  if (host === "video.twimg.com") return true;
  return /\.(mp4|webm|ogg)(\?|$)/i.test(url.pathname);
}

/**
 * Turn a public YouTube, Vimeo, or X/Twitter status URL into an embed URL.
 * Anything else returns null so story files cannot inject an arbitrary frame.
 * Prefer hero.videoFileUrl + a native <video> for X; this iframe path is the fallback.
 */
export function toEmbedUrl(input: string): string | null {
  const url = parseHttps(input);
  if (!url) return null;

  const host = hostOf(url);

  if (host === "youtu.be") {
    const id = url.pathname.split("/").filter(Boolean)[0];
    return id && YOUTUBE_ID.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : null;
  }

  if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
    const fromQuery = url.searchParams.get("v");
    const parts = url.pathname.split("/").filter(Boolean);
    const fromPath = parts[0] === "embed" || parts[0] === "shorts" ? parts[1] : null;
    const id = fromQuery || fromPath;
    return id && YOUTUBE_ID.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : null;
  }

  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const id = url.pathname.split("/").filter(Boolean).pop();
    return id && /^\d+$/.test(id) ? `https://player.vimeo.com/video/${id}` : null;
  }

  if (isXStatusUrl(input)) {
    const parts = url.pathname.split("/").filter(Boolean);
    const statusIndex = parts.indexOf("status");
    const id = parts[statusIndex + 1];
    return `https://platform.twitter.com/embed/Tweet.html?id=${id}`;
  }

  return null;
}

/** The name of the site a story's video is on, for the link under the player. */
export function videoSite(input: string): VideoSite {
  if (isXStatusUrl(input)) return "X";
  const embed = toEmbedUrl(input);
  if (embed?.startsWith("https://player.vimeo.com/")) return "Vimeo";
  return "YouTube";
}

/** Finish an iframe embed URL for playback: autoplay on YouTube/Vimeo, theme on X fallback. */
export function playbackEmbedUrl(embed: string, theme: "light" | "dark" = "light"): string {
  const url = new URL(embed);
  if (url.hostname === "platform.twitter.com") {
    url.searchParams.set("theme", theme);
    url.searchParams.set("dnt", "true");
    return url.toString();
  }
  url.searchParams.set("autoplay", "1");
  return url.toString();
}

/**
 * Same-origin URL the <video> element loads. video.twimg.com 403s with a
 * third-party Referer, so the Worker proxies allowed CDN URLs.
 */
export function remoteVideoPlayerPath(fileUrl: string): string {
  return `/media/remote-video?u=${encodeURIComponent(fileUrl)}`;
}
