/**
 * Site-wide settings. The publication name and the domain are these values.
 * Rename the site here and the masthead, titles, feeds, and share cards follow.
 * The hostname lives only here. Wrangler routes must match it;
 * `pnpm validate` checks that.
 */
export const siteConfig = {
  name: "The Upside",
  tagline: "Optimistic on purpose.",
  description:
    "Plain-language reports of AI put to a good use, each one linked to its sources. The upside rarely gets covered. This site does, and it says which side it picks.",
  locale: "en-US",
  /**
   * Apex domain, on the same Cloudflare account as previously.fyi.
   * Canonical URLs, the sitemap, RSS, and the www redirect all use this.
   * Wrangler routes must name this host; `pnpm validate` checks that.
   */
  domain: "readtheupside.com",
  /**
   * Sample stories are design fixtures. They stay visible while this is true,
   * and disappear from the site, the feed, and the people directory when an
   * editor sets it to false. Drafts are always hidden.
   */
  includeSamples: false,
} as const;

export function getSiteUrl(): string {
  return `https://${siteConfig.domain}`;
}

export const categorySlugs = [
  "math",
  "biology",
  "physics",
  "astronomy",
  "computer-science",
  "medicine",
  "accessibility",
  "creative",
  "filmmaking",
  "gamedev",
  "law",
  "logistics",
  "software",
  "work",
  "models",
] as const;

export type CategorySlug = (typeof categorySlugs)[number];

export type Category = {
  slug: CategorySlug;
  label: string;
  description: string;
  /** Field color. White text on this color meets WCAG AA. */
  color: string;
};

export type FieldRail = {
  id: string;
  label: string;
  slugs: readonly CategorySlug[];
};

export const categories: readonly Category[] = [
  {
    slug: "math",
    label: "Math",
    description:
      "Proofs, contests, and the kinds of problems students train for years to attempt.",
    color: "#2a3eb1",
  },
  {
    slug: "biology",
    label: "Biology",
    description:
      "Living systems, from the shape of a protein to the tools a biologist actually opens.",
    color: "#0d7a45",
  },
  {
    slug: "physics",
    label: "Physics",
    description:
      "Matter, weather, and energy, and the models that suggest what is worth trying next.",
    color: "#0e6d86",
  },
  {
    slug: "astronomy",
    label: "Astronomy",
    description: "Planets, stars and black holes found or checked with AI, often in public data.",
    color: "#1e3a8a",
  },
  {
    slug: "computer-science",
    label: "Computer science",
    description:
      "Proofs and discoveries about computation itself: algorithms, codes and the limits of what can be computed.",
    color: "#4338ca",
  },
  {
    slug: "medicine",
    label: "Medicine",
    description:
      "Care, screening, and the trials that say whether a tool belongs near a patient.",
    color: "#b42318",
  },
  {
    slug: "accessibility",
    label: "Accessibility",
    description: "Tools that give more people a way through an ordinary day.",
    color: "#5b35c6",
  },
  {
    slug: "creative",
    label: "Creative tools",
    description:
      "Instruments for images, music, writing, and design, when they genuinely widen the work.",
    color: "#b4235a",
  },
  {
    slug: "filmmaking",
    label: "Filmmaking",
    description: "New video models, tools and the people pushing the craft of making films with AI.",
    color: "#7a2e8e",
  },
  {
    slug: "gamedev",
    label: "Game development",
    description: "Engines, tools and agent workflows for making games, not one-prompt toys.",
    color: "#3f6212",
  },
  {
    slug: "law",
    label: "Law",
    description:
      "Courts, contracts, and access to justice, when a tool helps a person rather than burying them.",
    color: "#2c4a72",
  },
  {
    slug: "logistics",
    label: "Logistics",
    description: "Moving goods, food, and medicine with less waste and less waiting.",
    color: "#8a3e0a",
  },
  {
    slug: "software",
    label: "Software",
    description:
      "The programs under everything else, including the unglamorous ones that simply get faster.",
    color: "#1d4ed8",
  },
  {
    slug: "work",
    label: "Work",
    description:
      "Ordinary jobs, from a classroom to a design office, when a tool is already in someone's hands.",
    color: "#b4481d",
  },
  {
    slug: "models",
    label: "Model releases",
    description:
      "New models, told as what a person can now do, not as a leaderboard.",
    color: "#0f766e",
  },
];

/** Browse rows on the homepage. A story appears in the first rail that lists its field. */
export const fieldRails: readonly FieldRail[] = [
  { id: "science", label: "Science", slugs: ["math", "physics", "astronomy", "biology", "computer-science"] },
  { id: "health", label: "Health", slugs: ["medicine"] },
  { id: "access", label: "Accessibility", slugs: ["accessibility"] },
  { id: "making", label: "Creativity", slugs: ["filmmaking", "gamedev", "creative"] },
  { id: "building", label: "Work and software", slugs: ["work", "software", "logistics"] },
  { id: "models", label: "New models", slugs: ["models"] },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function isCategory(slug: string): slug is CategorySlug {
  return categories.some((category) => category.slug === slug);
}
