import { categorySlugs, getSiteUrl } from "../../site.config.ts";
import type { Story } from "./schema.ts";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function buildRobots(): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${getSiteUrl()}/sitemap.xml\n`;
}

export function buildSitemap(stories: readonly Story[]): string {
  const siteUrl = getSiteUrl();
  const homeLastMod = stories[0]?.date;
  const urls: { loc: string; lastmod?: string; changefreq: string; priority: string }[] = [
    { loc: `${siteUrl}/`, lastmod: homeLastMod, changefreq: "daily", priority: "1.0" },
    { loc: `${siteUrl}/about`, changefreq: "monthly", priority: "0.6" },
    { loc: `${siteUrl}/privacy`, changefreq: "yearly", priority: "0.2" },
    { loc: `${siteUrl}/people`, changefreq: "weekly", priority: "0.7" },
    { loc: `${siteUrl}/week`, lastmod: homeLastMod, changefreq: "daily", priority: "0.8" },
    { loc: `${siteUrl}/fields`, lastmod: homeLastMod, changefreq: "weekly", priority: "0.6" },
    ...categorySlugs.map((category) => ({
      loc: `${siteUrl}/field/${category}`,
      changefreq: "weekly",
      priority: "0.5",
    })),
    ...stories.map((story) => ({
      loc: `${siteUrl}/stories/${story.slug}`,
      lastmod: story.date,
      changefreq: "monthly",
      priority: "0.8",
    })),
  ];

  const body = urls
    .map((url) => {
      const lastmod = url.lastmod ? `\n    <lastmod>${url.lastmod}</lastmod>` : "";
      return `  <url>
    <loc>${escapeXml(url.loc)}</loc>${lastmod}
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;
}
