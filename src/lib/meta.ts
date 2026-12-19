import { getCategory, getSiteUrl, isCategory, siteConfig } from "../../site.config.ts";
import { getStoryStamp, getVisibleStories } from "./catalog.ts";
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
  modified?: string;
  /** Robots meta. Every page allows large image previews; the 404 page is also noindex. */
  robots?: string;
  jsonLd: Record<string, unknown>[];
};

const ROBOTS = "max-image-preview:large";

function abs(url: string): string {
  if (url.startsWith("https://")) return url;
  return `${getSiteUrl()}${url.startsWith("/") ? url : `/${url}`}`;
}

const ORG_ID = () => `${getSiteUrl()}/#organization`;
const SITE_ID = () => `${getSiteUrl()}/#website`;

/** The publication, as author and publisher. The logo is public/icon-512.png. */
function organization(): Record<string, unknown> {
  return {
    "@type": "Organization",
    "@id": ORG_ID(),
    name: siteConfig.name,
    url: `${getSiteUrl()}/`,
    logo: { "@type": "ImageObject", url: `${getSiteUrl()}/icon-512.png`, width: 512, height: 512 },
  };
}

/** Site name markup. Google reads it from the homepage. */
function websiteLd(): Record<string, unknown>[] {
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": SITE_ID(),
      name: siteConfig.name,
      alternateName: [siteConfig.domain],
      url: `${getSiteUrl()}/`,
      description: siteConfig.description,
      inLanguage: siteConfig.locale,
      publisher: { "@id": ORG_ID() },
    },
    { "@context": "https://schema.org", ...organization() },
  ];
}

function breadcrumbs(items: { name: string; path: string }[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: abs(item.path),
    })),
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
      title: siteConfig.homeTitle,
      description: siteConfig.description,
      path: "/",
      image: leadImage ? abs(leadImage) : undefined,
      imageAlt: leadAlt,
      type: "website",
      jsonLd: websiteLd(),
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
      jsonLd: [],
    };
  }

  if (path === "/privacy") {
    return {
      title: `Privacy notice · ${siteConfig.name}`,
      description: `How ${siteConfig.domain} handles information: hosting, videos, and the analytics you can turn off.`,
      path: "/privacy",
      type: "website",
      jsonLd: [],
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
      jsonLd: [],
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
      jsonLd: [],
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
      jsonLd: [],
    };
  }

  const field = /^\/field\/([a-z0-9-]+)$/.exec(path);
  if (field && isCategory(field[1])) {
    const category = getCategory(field[1]);
    const inField = stories.filter((story) => story.category === field[1]);
    const image = inField[0]?.hero;
    const title = category?.searchTitle ?? category?.label ?? "Field";
    return {
      title: `${title} · ${siteConfig.name}`,
      description: `${category?.description ?? ""} From ${siteConfig.name}.`,
      path,
      image: image?.image ? abs(image.image) : leadImage ? abs(leadImage) : undefined,
      imageAlt: image?.alt ?? leadAlt,
      type: "website",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: title,
          description: category?.description,
          url: abs(path),
          inLanguage: siteConfig.locale,
          isPartOf: { "@id": SITE_ID() },
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: inField.length,
            itemListElement: inField.map((story, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: abs(`/stories/${story.slug}`),
              name: storyTitle(story),
            })),
          },
        },
        breadcrumbs([
          { name: siteConfig.name, path: "/" },
          { name: "Fields", path: "/fields" },
          { name: category?.label ?? "Field", path },
        ]),
      ],
    };
  }

  const storyMatch = /^\/stories\/([a-z0-9-]+)$/.exec(path);
  if (storyMatch) {
    const story = stories.find((item) => item.slug === storyMatch[1]);
    if (story) {
      const title = storyTitle(story);
      const image = story.hero?.image ? abs(story.hero.image) : undefined;
      const category = getCategory(story.category);
      const stamp = getStoryStamp(story);
      const publisher = { ...organization() };
      return {
        title: `${title} · ${siteConfig.name}`,
        description: story.summary,
        path,
        image,
        imageAlt: story.hero?.alt,
        type: "article",
        published: stamp.published,
        modified: stamp.modified,
        jsonLd: [
          {
            "@context": "https://schema.org",
            "@type": "NewsArticle",
            headline: title,
            description: story.summary,
            url: abs(path),
            mainEntityOfPage: abs(path),
            datePublished: stamp.published,
            dateModified: stamp.modified,
            image: image ? [image] : undefined,
            articleSection: category?.label,
            inLanguage: siteConfig.locale,
            isAccessibleForFree: true,
            author: { "@type": "Organization", "@id": ORG_ID(), name: siteConfig.name, url: `${getSiteUrl()}/` },
            publisher,
          },
          breadcrumbs([
            { name: siteConfig.name, path: "/" },
            { name: category?.label ?? "Stories", path: `/field/${story.category}` },
            { name: title, path },
          ]),
        ],
      };
    }
  }

  return {
    title: `This page is not on the site · ${siteConfig.name}`,
    description: `The link may be old. ${siteConfig.name} shows the stories that are filed.`,
    path,
    type: "website",
    robots: "noindex",
    jsonLd: [],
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
    `<meta name="robots" content="${esc(meta.robots ?? ROBOTS)}" />`,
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
  if (meta.modified) {
    tags.push(`<meta property="article:modified_time" content="${esc(meta.modified)}" />`);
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
  setName("robots", meta.robots ?? ROBOTS);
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
  setProperty("article:modified_time", meta.modified);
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
