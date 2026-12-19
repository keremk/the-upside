#!/usr/bin/env node
// Turns the built client shell into one HTML file per route so crawlers
// receive the story, not an empty #root. Run from the Vite build (closeBundle).
import { createServer } from "vite";
import fs from "node:fs";
import path from "node:path";

const outDir = process.argv[2];
if (!outDir) {
  console.error("usage: node scripts/prerender.mjs <client-out-dir>");
  process.exit(2);
}

const templatePath = path.join(outDir, "index.html");
const template = fs.readFileSync(templatePath, "utf8");
if (!template.includes("<!--app-head-->") || !template.includes('<div id="root"></div>')) {
  console.error("Built index.html is missing the prerender markers.");
  process.exit(1);
}

const vite = await createServer({
  configFile: path.resolve("vite.ssr.config.ts"),
  server: { middlewareMode: true },
  appType: "custom",
});

try {
  const mod = await vite.ssrLoadModule("/src/entry-server.tsx");
  const pages = mod.routes();
  for (const route of pages) {
    const rendered = mod.render(route);
    writeRoute(route, apply(template, rendered.html, rendered.head));
  }
  fs.writeFileSync(path.join(outDir, "404.html"), apply(template, ...pair(mod.render("/no-such-page"))));
  fs.writeFileSync(path.join(outDir, "feed.xml"), mod.feed());
  fs.writeFileSync(path.join(outDir, "sitemap.xml"), mod.sitemap());
  fs.writeFileSync(path.join(outDir, "news-sitemap.xml"), mod.newsSitemap());
  fs.writeFileSync(path.join(outDir, "robots.txt"), mod.robots());

  const home = fs.readFileSync(path.join(outDir, "index.html"), "utf8");
  if (!home.includes("I pick the optimistic side of AI.")) {
    throw new Error("Homepage prerender is missing the honesty note.");
  }
  if (!home.includes('data-prerender="true"')) {
    throw new Error("Homepage was not marked for hydration.");
  }
  const storyRoute = pages.find((route) => route.startsWith("/stories/"));
  if (!storyRoute) throw new Error("No story route to prerender.");
  const storyHtml = fs.readFileSync(path.join(outDir, storyRoute.slice(1), "index.html"), "utf8");
  if (!storyHtml.includes("What happened") || !storyHtml.includes('property="og:title"')) {
    throw new Error(`Story prerender is incomplete: ${storyRoute}`);
  }
  checkBuiltPages(pages, new Map(mod.filingDates()));
  console.log(`Prerendered ${pages.length} routes.`);
} finally {
  await vite.close();
}

/**
 * Every page: each srcset file exists, each JSON-LD block parses, and a story
 * page's datePublished is its filing date, not the date the work was reported.
 */
function checkBuiltPages(pages, filingDates) {
  const seen = new Set();
  for (const route of pages) {
    const file = route === "/" ? path.join(outDir, "index.html") : path.join(outDir, route.slice(1), "index.html");
    const html = fs.readFileSync(file, "utf8");
    for (const match of html.matchAll(/srcset="([^"]+)"/g)) {
      for (const candidate of match[1].split(",")) {
        const url = candidate.trim().split(/\s+/)[0];
        if (seen.has(url)) continue;
        if (!fs.existsSync(path.join(outDir, url.slice(1)))) throw new Error(`${route}: srcset file missing: ${url}`);
        seen.add(url);
      }
    }
    for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      let data;
      try {
        data = JSON.parse(match[1]);
      } catch {
        throw new Error(`${route}: structured data does not parse`);
      }
      if (data["@type"] === "NewsArticle") {
        const filed = filingDates.get(route);
        if (!data.datePublished?.startsWith(filed)) {
          throw new Error(`${route}: datePublished ${data.datePublished} is not the filing date ${filed}`);
        }
        if (!(Date.parse(data.dateModified) >= Date.parse(data.datePublished))) {
          throw new Error(`${route}: dateModified must be on or after datePublished`);
        }
      }
    }
  }
}

function pair(rendered) {
  return [rendered.html, rendered.head];
}

function writeRoute(route, html) {
  const file = route === "/" ? path.join(outDir, "index.html") : path.join(outDir, route.slice(1), "index.html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

function apply(shell, html, head) {
  const withHead = shell.replace(
    /<!--app-head-->[\s\S]*?<!--\/app-head-->/,
    `<!--app-head-->\n    ${head}\n    <!--/app-head-->`,
  );
  return withHead.replace('<div id="root"></div>', `<div id="root" data-prerender="true">${html}</div>`);
}
