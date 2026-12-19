/**
 * Site-wide settings. The publication name and the domain are these values.
 * Rename the site here and the masthead, titles, feeds, and share cards follow.
 * The hostname lives only here. Wrangler routes must match it;
 * `pnpm validate` checks that.
 */
export const siteConfig = {
  name: "The Upside",
  tagline: "Optimistic on purpose.",
  /** The homepage title in search results and tabs. */
  homeTitle: "The Upside: good news about AI, explained with sources",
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
   * editor sets it to false.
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
  /** The field page's title in search results and tabs. Says what a reader would search for. */
  searchTitle: string;
  description: string;
  /** Field color. White text on this color meets WCAG AA. */
  color: string;
};

export type FieldGroup = {
  id: string;
  label: string;
  /** One line under the carousel title. Written for a reader, not a specialist. */
  description: string;
  slugs: readonly CategorySlug[];
};

export const categories: readonly Category[] = [
  {
    slug: "math",
    label: "Math",
    searchTitle: "AI in math: proofs, conjectures and contest problems",
    description:
      "Proofs, contests, and the kinds of problems students train for years to attempt.",
    color: "#2a3eb1",
  },
  {
    slug: "biology",
    label: "Biology",
    searchTitle: "AI in biology: proteins, cells and lab tools",
    description:
      "Living systems, from the shape of a protein to the tools a biologist actually opens.",
    color: "#0d7a45",
  },
  {
    slug: "physics",
    label: "Physics",
    searchTitle: "AI in physics: matter, weather and energy",
    description:
      "Matter, weather, and energy, and the models that suggest what is worth trying next.",
    color: "#0e6d86",
  },
  {
    slug: "astronomy",
    label: "Astronomy",
    searchTitle: "AI in astronomy: planets, stars and black holes",
    description: "Planets, stars and black holes found or checked with AI, often in public data.",
    color: "#1e3a8a",
  },
  {
    slug: "computer-science",
    label: "Computer science",
    searchTitle: "AI in computer science: algorithms, codes and proofs",
    description:
      "Proofs and discoveries about computation itself: algorithms, codes and the limits of what can be computed.",
    color: "#4338ca",
  },
  {
    slug: "medicine",
    label: "Medicine",
    searchTitle: "AI in medicine: trials, screening and care",
    description:
      "Care, screening, and the trials that say whether a tool belongs near a patient.",
    color: "#b42318",
  },
  {
    slug: "accessibility",
    label: "Accessibility",
    searchTitle: "AI for accessibility: tools for everyday life",
    description: "Tools that give more people a way through an ordinary day.",
    color: "#5b35c6",
  },
  {
    slug: "creative",
    label: "Creative tools",
    searchTitle: "AI creative tools: images, music, writing and design",
    description:
      "Instruments for images, music, writing, and design, when they genuinely widen the work.",
    color: "#b4235a",
  },
  {
    slug: "filmmaking",
    label: "Filmmaking",
    searchTitle: "AI filmmaking: video models, tools and filmmakers",
    description: "New video models, tools and the people pushing the craft of making films with AI.",
    color: "#7a2e8e",
  },
  {
    slug: "gamedev",
    label: "Game development",
    searchTitle: "AI in game development: engines, tools and agents",
    description: "Engines, tools and agent workflows for making games, not one-prompt toys.",
    color: "#3f6212",
  },
  {
    slug: "law",
    label: "Law",
    searchTitle: "AI in law: courts, contracts and access to justice",
    description:
      "Courts, contracts, and access to justice, when a tool helps a person rather than burying them.",
    color: "#2c4a72",
  },
  {
    slug: "logistics",
    label: "Logistics",
    searchTitle: "AI in logistics: moving goods, food and medicine",
    description: "Moving goods, food, and medicine with less waste and less waiting.",
    color: "#8a3e0a",
  },
  {
    slug: "software",
    label: "Software",
    searchTitle: "AI in software: faster programs and checked code",
    description:
      "The programs under everything else, including the unglamorous ones that simply get faster.",
    color: "#1d4ed8",
  },
  {
    slug: "work",
    label: "Work",
    searchTitle: "AI at work: classrooms, offices and everyday jobs",
    description:
      "Ordinary jobs, from a classroom to a design office, when a tool is already in someone's hands.",
    color: "#b4481d",
  },
  {
    slug: "models",
    label: "Model releases",
    searchTitle: "New AI models: what you can do with them",
    description:
      "New models, told as what a person can now do, not as a leaderboard.",
    color: "#0f766e",
  },
];

/**
 * Homepage carousels and the Fields menu. Every category is in exactly one group.
 * Science is the cluster Kerem asked for (math, biology, physics), plus astronomy
 * and computer science, which read as discoveries rather than product news.
 * Law sits with Work so it is on the homepage; it had no rail before.
 */
export const fieldGroups: readonly FieldGroup[] = [
  {
    id: "science",
    label: "Science",
    description: "Proofs, living systems, matter, the sky, and what a computer can settle.",
    slugs: ["math", "biology", "physics", "astronomy", "computer-science"],
  },
  {
    id: "health",
    label: "Health",
    description: "Care, trials, and tools that give someone a way through the day.",
    slugs: ["medicine", "accessibility"],
  },
  {
    id: "making",
    label: "Making",
    description: "Films, games, and tools for images, music, and design.",
    slugs: ["filmmaking", "gamedev", "creative"],
  },
  {
    id: "work",
    label: "Work",
    description: "Jobs, software, moving goods, and the law.",
    slugs: ["work", "software", "logistics", "law"],
  },
  {
    id: "models",
    label: "New models",
    description: "What a person can do with a model that just shipped.",
    slugs: ["models"],
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function isCategory(slug: string): slug is CategorySlug {
  return categories.some((category) => category.slug === slug);
}
