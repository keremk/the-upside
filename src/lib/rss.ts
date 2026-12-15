import { getCategory, siteConfig } from "../../site.config.ts";
import { rfc822 } from "./dates.ts";
import type { Story } from "./schema.ts";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function buildRss(stories: readonly Story[], siteUrl: string): string {
  const items = stories
    .map((story) => {
      const category = getCategory(story.category);
      const title = story.status === "sample" ? `[Sample] ${story.title}` : story.title;
      const link = `${siteUrl}/stories/${story.slug}`;
      const description =
        story.status === "sample"
          ? `Sample edition, not original reporting. ${story.summary}`
          : story.summary;
      return `    <item>
      <title>${escapeXml(title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${rfc822(story.date)}</pubDate>
      <category>${escapeXml(category?.label ?? story.category)}</category>
      <description>${escapeXml(description)}</description>
    </item>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(siteConfig.name)}</title>
    <link>${escapeXml(siteUrl)}</link>
    <description>${escapeXml(siteConfig.description)}</description>
    <language>en-us</language>
${items}
  </channel>
</rss>
`;
}
