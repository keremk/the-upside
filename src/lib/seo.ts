import { categorySlugs, getSiteUrl, siteConfig } from "../../site.config.ts";
import type { Story } from "./schema.ts";
import { newest, storyStamp, type StoryStamp } from "./story-dates.ts";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

type StampOf = (story: Story) => StoryStamp;
const fromFilingDate: StampOf = (story) => storyStamp(story.date);

export function buildRobots(): string {
  const site = getSiteUrl();
  return `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\nSitemap: ${site}/news-sitemap.xml\n`;
}

/**
 * Every page. lastmod is the last change to what the page shows: a story's
 * file in git; a field page's newest story change; the homepage's newest
 * change anywhere. Pages without dated content carry none.
 */
export function buildSitemap(stories: readonly Story[], stampOf: StampOf = fromFilingDate): string {
  const siteUrl = getSiteUrl();
  const modified = (list: readonly Story[]) => newest(list.map((story) => stampOf(story).modified));
  const everything = modified(stories);
  const urls: { loc: string; lastmod?: string }[] = [
    { loc: `${siteUrl}/`, lastmod: everything },
    { loc: `${siteUrl}/about` },
    { loc: `${siteUrl}/privacy` },
    { loc: `${siteUrl}/people` },
    { loc: `${siteUrl}/week`, lastmod: everything },
    { loc: `${siteUrl}/fields`, lastmod: everything },
    ...categorySlugs.map((category) => ({
      loc: `${siteUrl}/field/${category}`,
      lastmod: modified(stories.filter((story) => story.category === category)),
    })),
    ...stories.map((story) => ({
      loc: `${siteUrl}/stories/${story.slug}`,
      lastmod: stampOf(story).modified,
    })),
  ];

  const body = urls
    .map((url) => {
      const lastmod = url.lastmod ? `\n    <lastmod>${escapeXml(url.lastmod)}</lastmod>` : "";
      return `  <url>\n    <loc>${escapeXml(url.loc)}</loc>${lastmod}\n  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;
}

/** Google News lists only articles from the last two days. */
export const NEWS_WINDOW_MS = 2 * 86_400_000;

/**
 * Google News sitemap: stories that went on the site in the two days before
 * `now`. Older stories stay in the main sitemap only.
 */
export function buildNewsSitemap(
  stories: readonly Story[],
  stampOf: StampOf = fromFilingDate,
  now: Date = new Date(),
): string {
  const siteUrl = getSiteUrl();
  const recent = stories.filter((story) => {
    const published = Date.parse(stampOf(story).published);
    return now.getTime() - published <= NEWS_WINDOW_MS && published <= now.getTime();
  });
  const body = recent
    .map(
      (story) => `  <url>
    <loc>${escapeXml(`${siteUrl}/stories/${story.slug}`)}</loc>
    <news:news>
      <news:publication>
        <news:name>${escapeXml(siteConfig.name)}</news:name>
        <news:language>en</news:language>
      </news:publication>
      <news:publication_date>${escapeXml(stampOf(story).published)}</news:publication_date>
      <news:title>${escapeXml(story.title)}</news:title>
    </news:news>
  </url>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${body}
</urlset>
`;
}
