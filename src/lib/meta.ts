import { getCategory, getSiteUrl, isCategory, siteConfig } from "../../site.config.ts";
import { getVisibleStories } from "./catalog.ts";
import { edition } from "./edition.ts";
import type { Story } from "./schema.ts";

export type PageMeta = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type: "website" | "article";
  published?: string;
  jsonLd: Record<string, unknown>[];
};

function abs(url: string): string {
  if (url.startsWith("https://")) return url;
  return `${getSiteUrl()}${url.startsWith("/") ? url : `/${url}`}`;
}

function websiteLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    description: siteConfig.description,
    url: getSiteUrl(),
  };
}

function storyTitle(story: Story): string {
  return story.status === "sample" ? `${story.title} (Sample)` : story.title;
}

export function metaForPath(pathname: string): PageMeta {
  const path = pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  const stories = getVisibleStories();
  const lead = stories.find((story) => story.slug === edition.lead) ?? stories[0];
  const leadImage = lead?.hero?.image;
  const leadAlt = lead?.hero?.alt;

  if (path === "/") {
    return {
      title: `${siteConfig.name} — ${siteConfig.tagline}`,
      description: siteConfig.description,
      path: "/",
      image: leadImage ? abs(leadImage) : undefined,
      imageAlt: leadAlt,
      type: "website",
      jsonLd: [websiteLd()],
    };
  }

  if (path === "/about") {
    return {
      title: `Why this site exists · ${siteConfig.name}`,
      description: `Why ${siteConfig.name} picks the optimistic side of AI, and how each story points back to its sources.`,
      path: "/about",
      image: leadImage ? abs(leadImage) : undefined,
      imageAlt: leadAlt,
      type: "website",
      jsonLd: [websiteLd()],
    };
  }

  if (path === "/privacy") {
    return {
      title: `Privacy notice · ${siteConfig.name}`,
      description: `How ${siteConfig.domain} handles information: hosting, videos, and the analytics you can turn off.`,
      path: "/privacy",
      type: "website",
      jsonLd: [websiteLd()],
    };
  }

  if (path === "/week") {
    return {
      title: `This week · ${siteConfig.name}`,
      description: `Every story filed this week on ${siteConfig.name}, newest first.`,
      path: "/week",
      image: leadImage ? abs(leadImage) : undefined,
      imageAlt: leadAlt,
      type: "website",
      jsonLd: [websiteLd()],
    };
  }

  if (path === "/fields") {
    return {
      title: `Fields · ${siteConfig.name}`,
      description: `Every field on ${siteConfig.name}, from biology to law, with its newest story.`,
      path: "/fields",
      image: leadImage ? abs(leadImage) : undefined,
      imageAlt: leadAlt,
      type: "website",
      jsonLd: [websiteLd()],
    };
  }

  if (path === "/people") {
    return {
      title: `People to follow · ${siteConfig.name}`,
      description: `People to follow on ${siteConfig.name}, grouped by field, including researchers at AI labs.`,
      path: "/people",
      image: leadImage ? abs(leadImage) : undefined,
      imageAlt: leadAlt,
      type: "website",
      jsonLd: [websiteLd()],
    };
  }

  const field = /^\/field\/([a-z0-9-]+)$/.exec(path);
  if (field && isCategory(field[1])) {
    const category = getCategory(field[1]);
    const image = stories.find((story) => story.category === field[1])?.hero;
    return {
      title: `${category?.label ?? "Field"} · ${siteConfig.name}`,
      description: `${category?.description ?? ""} From ${siteConfig.name}.`,
      path,
      image: image?.image ? abs(image.image) : leadImage ? abs(leadImage) : undefined,
      imageAlt: image?.alt ?? leadAlt,
      type: "website",
      jsonLd: [websiteLd()],
    };
  }

  const storyMatch = /^\/stories\/([a-z0-9-]+)$/.exec(path);
  if (storyMatch) {
    const story = stories.find((item) => item.slug === storyMatch[1]);
    if (story) {
      const title = storyTitle(story);
      const image = story.hero?.image ? abs(story.hero.image) : undefined;
      return {
        title: `${title} · ${siteConfig.name}`,
        description: story.summary,
        path,
        image,
        imageAlt: story.hero?.alt,
        type: "article",
        published: story.originalDate ?? story.date,
        jsonLd: [
          websiteLd(),
          {
            "@context": "https://schema.org",
            "@type": "NewsArticle",
            headline: title,
            description: story.summary,
            datePublished: story.originalDate ?? story.date,
            dateModified: story.date,
            image: image ? [image] : undefined,
            mainEntityOfPage: abs(path),
            author: { "@type": "Organization", "name": siteConfig.name },
            publisher: { "@type": "Organization", "name": siteConfig.name },
          },
        ],
      };
    }
  }

  return {
    title: `This page is not on the site · ${siteConfig.name}`,
    description: `The link may be old. ${siteConfig.name} shows the stories that are filed.`,
    path,
    type: "website",
    jsonLd: [websiteLd()],
  };
}

function esc(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function renderHead(meta: PageMeta): string {
  const url = `${getSiteUrl()}${meta.path === "/" ? "/" : meta.path}`;
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<link rel="canonical" href="${esc(url)}" />`,
    `<meta property="og:site_name" content="${esc(siteConfig.name)}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:type" content="${meta.type}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta name="twitter:card" content="${meta.image ? "summary_large_image" : "summary"}" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
  ];
  if (meta.image) {
    tags.push(`<meta property="og:image" content="${esc(meta.image)}" />`);
    tags.push(`<meta name="twitter:image" content="${esc(meta.image)}" />`);
    if (meta.imageAlt) {
      tags.push(`<meta property="og:image:alt" content="${esc(meta.imageAlt)}" />`);
      tags.push(`<meta name="twitter:image:alt" content="${esc(meta.imageAlt)}" />`);
    }
  }
  if (meta.published) {
    tags.push(`<meta property="article:published_time" content="${esc(meta.published)}" />`);
  }
  for (const entry of meta.jsonLd) {
    const json = JSON.stringify(entry).replaceAll("<", "\\u003c");
    tags.push(`<script type="application/ld+json">${json}</script>`);
  }
  return tags.join("\n    ");
}

export function applyMeta(meta: PageMeta): void {
  document.title = meta.title;
  setName("description", meta.description);
  const url = `${getSiteUrl()}${meta.path === "/" ? "/" : meta.path}`;
  setLink("canonical", url);
  setProperty("og:site_name", siteConfig.name);
  setProperty("og:locale", "en_US");
  setProperty("og:type", meta.type);
  setProperty("og:title", meta.title);
  setProperty("og:description", meta.description);
  setProperty("og:url", url);
  setName("twitter:card", meta.image ? "summary_large_image" : "summary");
  setName("twitter:title", meta.title);
  setName("twitter:description", meta.description);
  setProperty("og:image", meta.image);
  setName("twitter:image", meta.image);
  setProperty("og:image:alt", meta.imageAlt);
  setName("twitter:image:alt", meta.imageAlt);
  setProperty("article:published_time", meta.published);
}

function setName(name: string, content: string | undefined) {
  setMeta("name", name, content);
}

function setProperty(property: string, content: string | undefined) {
  setMeta("property", property, content);
}

function setMeta(attr: "name" | "property", key: string, content: string | undefined) {
  const selector = `meta[${attr}="${key}"]`;
  let el = document.head.querySelector(selector);
  if (!content) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.append(el);
  }
  el.setAttribute("content", content);
}

function setLink(rel: string, href: string) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.append(el);
  }
  el.setAttribute("href", href);
}
