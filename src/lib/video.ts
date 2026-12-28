const ID = /^[\w-]{6,}$/;

/**
 * Turn a public YouTube or Vimeo URL into an embed URL.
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
    return id && ID.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : null;
  }

  if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
    const fromQuery = url.searchParams.get("v");
    const parts = url.pathname.split("/").filter(Boolean);
    const fromPath = parts[0] === "embed" || parts[0] === "shorts" ? parts[1] : null;
    const id = fromQuery || fromPath;
    return id && ID.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : null;
  }

  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const id = url.pathname.split("/").filter(Boolean).pop();
    return id && /^\d+$/.test(id) ? `https://player.vimeo.com/video/${id}` : null;
  }

  return null;
}

/** The name of the site a story's video is on, for the link under the player. */
export function videoSite(input: string): "YouTube" | "Vimeo" {
  return toEmbedUrl(input)?.startsWith("https://player.vimeo.com/") ? "Vimeo" : "YouTube";
}
