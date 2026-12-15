/**
 * Response helpers. Static assets get the same security headers from the
 * `_headers` file written at build time (see `staticHeaders` in vite.config.ts).
 * This Worker only answers when no asset matched.
 */

export const notFound = (error: string) => Response.json({ error }, { status: 404 });

export function withSecurityHeaders(response: Response, opts: { page: boolean }): Response {
  const next = new Response(response.body, response);
  next.headers.set("X-Content-Type-Options", "nosniff");
  next.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  next.headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");
  if (!opts.page) next.headers.set("Content-Security-Policy", "default-src 'none'; frame-ancestors 'none'");
  return next;
}
