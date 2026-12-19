import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { categorySlugs, getSiteUrl } from "../site.config.ts";
import { App } from "./App.tsx";
import { getStoryStamp, getVisibleStories } from "./lib/catalog.ts";
import { metaForPath, renderHead } from "./lib/meta.ts";
import { buildRss } from "./lib/rss.ts";
import { buildNewsSitemap, buildRobots, buildSitemap } from "./lib/seo.ts";

export function render(url: string): { html: string; head: string } {
  const html = renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  );
  return { html, head: renderHead(metaForPath(url)) };
}

export function routes(): string[] {
  const stories = getVisibleStories();
  return [
    "/",
    "/about",
    "/people",
    "/week",
    "/privacy",
    "/fields",
    ...categorySlugs.map((category) => `/field/${category}`),
    ...stories.map((story) => `/stories/${story.slug}`),
  ];
}

export function feed(): string {
  return buildRss(getVisibleStories(), getSiteUrl());
}

export function sitemap(): string {
  return buildSitemap(getVisibleStories(), getStoryStamp);
}

/** [route, filing date] for each story, for the prerender's checks. */
export function filingDates(): [string, string][] {
  return getVisibleStories().map((story) => [`/stories/${story.slug}`, story.date]);
}

export function newsSitemap(): string {
  return buildNewsSitemap(getVisibleStories(), getStoryStamp);
}

export function robots(): string {
  return buildRobots();
}
