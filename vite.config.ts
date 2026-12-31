import { spawnSync } from "node:child_process";
import path from "node:path";
import { cloudflare } from "@cloudflare/vite-plugin";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { contentPlugin } from "./vite.content.ts";

/**
 * Static-asset `_headers` (Workers static assets apply it). The CSP allows
 * scripts, styles and fonts only from this site (fonts are self-hosted in public/fonts), YouTube
 * and Vimeo embeds, X CDN MP4s in a native player (and an X tweet embed as fallback), https images
 * (stories may point at an https hero), and PostHog's EU endpoint (src/lib/analytics.ts,
 * docs/operations/analytics.md).
 */
function staticHeaders(): Plugin {
  const csp = [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self' 'unsafe-inline'",
    "font-src 'self'",
    "img-src 'self' data: https:",
    "media-src 'self' https://video.twimg.com",
    "frame-src https://www.youtube-nocookie.com https://player.vimeo.com https://platform.twitter.com",
    "connect-src 'self' https://eu.i.posthog.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; ");
  const all = [
    "X-Content-Type-Options: nosniff",
    "Referrer-Policy: strict-origin-when-cross-origin",
    "Strict-Transport-Security: max-age=31536000; includeSubDomains; preload",
    "Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()",
    `Content-Security-Policy: ${csp}`,
  ];
  const source = [
    "/*",
    ...all.map((header) => `  ${header}`),
    "/assets/*",
    "  Cache-Control: public, max-age=31536000, immutable",
    // Font files keep their names if they are ever replaced, so they are cached for a day, not forever.
    "/fonts/*",
    "  Cache-Control: public, max-age=86400",
    "/feed.xml",
    "  Content-Type: application/rss+xml; charset=utf-8",
    "  Cache-Control: public, max-age=3600",
    "",
  ].join("\n");
  return {
    name: "upside:static-headers",
    apply: "build",
    generateBundle() {
      if (this.environment?.name !== "client") return;
      this.emitFile({ type: "asset", fileName: "_headers", source });
    },
  };
}

/** Writes the WebP picture copies, then one HTML file per route, plus feed, sitemaps, and robots. */
function prerender(): Plugin {
  let done = false;
  return {
    name: "upside:prerender",
    apply: "build",
    closeBundle() {
      if (this.environment?.name !== "client" || done) return;
      done = true;
      const root = this.environment.config.root;
      const outDir = path.resolve(root, this.environment.config.build.outDir);
      for (const script of ["scripts/responsive-images.mjs", "scripts/prerender.mjs"]) {
        const result = spawnSync(process.execPath, [script, outDir], { cwd: root, stdio: "inherit" });
        if (result.status !== 0) throw new Error(`${script} failed`);
      }
    },
  };
}

export default defineConfig(({ command, mode }) => {
  const devServer = command === "serve" && mode === "development";
  return {
    plugins: [
      contentPlugin({ variants: command === "build" }),
      staticHeaders(),
      react(),
      cloudflare({ configPath: devServer ? "./wrangler.dev.jsonc" : "./wrangler.jsonc" }),
      prerender(),
    ],
    server: { port: 5190, strictPort: true, host: true },
    preview: { port: 5190, strictPort: true, host: true },
  };
});
