// Tells IndexNow (Bing and the other participating engines) which pages a deploy added, changed or removed.
// Protocol: https://www.indexnow.org/documentation. One POST to api.indexnow.org is shared with every
// participating engine. Only changed URLs are sent ("Do not resubmit unchanged URLs"), at most 10,000 a post.
// The key is public by design: it is the file public/<key>.txt, served at the site root.
// Ported from the Latent Matinee repo (ai-films), plus a wait for the key file: there, the first
// submission after a new key was refused (403) because it went out before the key file was live.
import { readdirSync, readFileSync } from "node:fs";
import { getSiteUrl } from "../site.config.ts";

export const SITE = getSiteUrl();
const ENDPOINT = "https://api.indexnow.org/indexnow";
const MAX_URLS = 10_000;

/** The key from <dir>/<key>.txt (8–128 of a-z, A-Z, 0-9 and dashes; the file holds only the key). */
export function indexNowKey(dir = "public") {
  const file = readdirSync(dir).find((name) => /^[A-Za-z0-9-]{8,128}\.txt$/.test(name) && name !== "robots.txt");
  if (!file) return undefined;
  const key = file.slice(0, -4);
  return readFileSync(`${dir}/${file}`, "utf8").trim() === key ? key : undefined;
}

/** URL → lastmod ("" when absent) from a sitemap's XML. */
export function sitemapEntries(xml) {
  const out = new Map();
  for (const m of xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>(?:\s*<lastmod>([^<]+)<\/lastmod>)?/g)) {
    out.set(m[1].replaceAll("&amp;", "&"), m[2] ?? "");
  }
  return out;
}

/** URLs that are new, have a different lastmod, or are gone since the previous sitemap. */
export function changedUrls(previousXml, nextXml) {
  const before = sitemapEntries(previousXml);
  const after = sitemapEntries(nextXml);
  const changed = [...after].filter(([url, date]) => before.get(url) !== date).map(([url]) => url);
  const removed = [...before.keys()].filter((url) => !after.has(url));
  return [...changed, ...removed];
}

/** The live sitemap before the deploy replaces it; undefined when it cannot be read. */
export async function liveSitemap(fetcher = fetch) {
  try {
    const response = await fetcher(`${SITE}/sitemap.xml`, {
      signal: AbortSignal.timeout(20_000),
      headers: { "Cache-Control": "no-cache" },
    });
    return response.ok ? await response.text() : undefined;
  } catch {
    return undefined;
  }
}

/** Waits until the live site serves the key file, so the engines can verify it. True when it does. */
export async function keyIsLive(key, fetcher = fetch, { tries = 12, waitMs = 5_000 } = {}) {
  for (let attempt = 0; attempt < tries; attempt += 1) {
    try {
      const response = await fetcher(`${SITE}/${key}.txt`, {
        signal: AbortSignal.timeout(10_000),
        headers: { "Cache-Control": "no-cache" },
      });
      if (response.ok && (await response.text()).trim() === key) return true;
    } catch {
      // not reachable yet
    }
    if (attempt < tries - 1) await new Promise((resolve) => setTimeout(resolve, waitMs));
  }
  return false;
}

/** Posts the URLs in batches; returns one line per batch for the deploy log. Never throws. */
export async function submit(urls, key, fetcher = fetch) {
  if (!urls.length) return ["IndexNow: no changed pages to submit."];
  const log = [];
  for (let i = 0; i < urls.length; i += MAX_URLS) {
    const urlList = urls.slice(i, i + MAX_URLS);
    try {
      const response = await fetcher(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({ host: new URL(SITE).host, key, keyLocation: `${SITE}/${key}.txt`, urlList }),
        signal: AbortSignal.timeout(30_000),
      });
      const meaning =
        {
          200: "accepted",
          202: "received, key check pending",
          400: "invalid format",
          403: "key not valid",
          422: "URLs or key rejected",
          429: `too many requests (retry after ${response.headers.get("retry-after") ?? "?"})`,
        }[response.status] ?? "unexpected response";
      log.push(`IndexNow: ${urlList.length} URLs → HTTP ${response.status} (${meaning}).`);
    } catch (error) {
      log.push(`IndexNow: ${urlList.length} URLs not sent (${error.message}).`);
    }
  }
  return log;
}
