/**
 * The Upside Worker. Prerendered HTML, media, the feed, the sitemap, and
 * robots.txt are static assets. Wrangler serves those first. A request reaches
 * this handler only when nothing matched, except `/media/remote-video`, which
 * runs in the Worker first so X CDN MP4s can stream through this origin.
 *
 * Extensionless HTML misses get the prerendered 404 page with a 404 status.
 * `html_handling` redirects `/404.html` to `/404`, so the fetch follows that.
 * Local preview does not apply `not_found_handling` before the Worker; this is
 * what serves the 404 page. Other misses stay a small JSON 404.
 */
import { notFound, withSecurityHeaders } from "./http.ts";
import { proxyRemoteVideo } from "./remote-video.ts";

export default {
  async fetch(request, env): Promise<Response> {
    const proxied = await proxyRemoteVideo(request);
    if (proxied) return proxied;

    if (request.method !== "GET" && request.method !== "HEAD") {
      return withSecurityHeaders(notFound("Not found."), { page: false });
    }

    const url = new URL(request.url);
    const accept = request.headers.get("accept") ?? "";
    const last = url.pathname.split("/").pop() ?? "";
    const extensionless = last.length > 0 && !last.includes(".");
    const wantsPage = accept.includes("text/html") || ((accept.includes("*/*") || accept === "") && extensionless);
    if (!wantsPage) return withSecurityHeaders(notFound("Not found."), { page: false });

    const direct = await env.ASSETS.fetch(new URL("/404.html", url));
    const location = direct.headers.get("location");
    const page =
      direct.status >= 300 && direct.status < 400 && location
        ? await env.ASSETS.fetch(new URL(location, url))
        : direct.ok
          ? direct
          : await env.ASSETS.fetch(new URL("/404", url));
    if (page.ok) return new Response(page.body, { status: 404, headers: page.headers });
    return withSecurityHeaders(notFound("Not found."), { page: false });
  },
} satisfies ExportedHandler<Env>;
