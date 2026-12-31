const YOUTUBE_ID = /^[\w-]{6,}$/;
const TWEET_ID = /^\d{5,20}$/;

export type VideoSite = "YouTube" | "Vimeo" | "X";

/**
 * Turn a public YouTube, Vimeo, or X/Twitter status URL into an embed URL.
 * Anything else returns null so story files cannot inject an arbitrary frame.
 */
export function toEmbedUrl(input: string): string | null {
  let url: URL;
  try {
    url = new URL(input);
  } catch {
    return null;
  }
  if (url.protocol !== "https:") return null;

  const host = url.hostname.toLowerCase().replace(/^www\./, "");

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

  if (
    host === "x.com" ||
    host === "twitter.com" ||
    host === "mobile.x.com" ||
    host === "mobile.twitter.com"
  ) {
    const parts = url.pathname.split("/").filter(Boolean);
    const statusIndex = parts.indexOf("status");
    const id = statusIndex >= 0 ? parts[statusIndex + 1] : undefined;
    return id && TWEET_ID.test(id) ? `https://platform.twitter.com/embed/Tweet.html?id=${id}` : null;
  }

  return null;
}

/** The name of the site a story's video is on, for the link under the player. */
export function videoSite(input: string): VideoSite {
  const embed = toEmbedUrl(input);
  if (embed?.startsWith("https://player.vimeo.com/")) return "Vimeo";
  if (embed?.startsWith("https://platform.twitter.com/")) return "X";
  return "YouTube";
}

/** Finish an embed URL for playback: autoplay on YouTube/Vimeo, theme on X. */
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
