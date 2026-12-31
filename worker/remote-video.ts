/**
 * Same-origin proxy for X CDN MP4s. video.twimg.com 403s when the browser
 * sends a third-party Referer, and Chromium ignores referrerpolicy on <video>,
 * so the story player loads /media/remote-video?u=… instead of the CDN URL
 * directly. Only https://video.twimg.com/… is allowed. Range requests pass
 * through so the file streams; the bytes are not stored on this site.
 */

const ALLOWED_HOSTS = new Set(["video.twimg.com"]);

export function badVideoRequest(message: string, status = 400): Response {
  return Response.json({ error: message }, { status });
}

/** Handle GET/HEAD /media/remote-video?u=<https url>. Returns null when the path is not ours. */
export async function proxyRemoteVideo(request: Request): Promise<Response | null> {
  const url = new URL(request.url);
  if (url.pathname !== "/media/remote-video") return null;
  if (request.method !== "GET" && request.method !== "HEAD") {
    return badVideoRequest("Method not allowed", 405);
  }

  const target = url.searchParams.get("u");
  if (!target) return badVideoRequest("Missing u");

  let remote: URL;
  try {
    remote = new URL(target);
  } catch {
    return badVideoRequest("Invalid u");
  }
  if (remote.protocol !== "https:" || !ALLOWED_HOSTS.has(remote.hostname)) {
    return badVideoRequest("Host not allowed", 403);
  }

  const upstreamHeaders = new Headers();
  const range = request.headers.get("Range");
  if (range) upstreamHeaders.set("Range", range);
  // Omit Referer/Origin so the CDN accepts the request.

  const upstream = await fetch(remote, {
    method: request.method,
    headers: upstreamHeaders,
    redirect: "follow",
  });

  const headers = new Headers();
  const pass = [
    "content-type",
    "content-length",
    "content-range",
    "accept-ranges",
    "cache-control",
    "etag",
    "last-modified",
  ];
  for (const name of pass) {
    const value = upstream.headers.get(name);
    if (value) headers.set(name, value);
  }
  if (!headers.has("cache-control")) headers.set("Cache-Control", "public, max-age=3600");
  headers.set("X-Content-Type-Options", "nosniff");

  return new Response(request.method === "HEAD" ? null : upstream.body, {
    status: upstream.status,
    headers,
  });
}
