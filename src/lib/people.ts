import type { Story } from "./schema.ts";

export type CitedStory = {
  slug: string;
  title: string;
};

export type FollowedPerson = {
  name: string;
  handle: string;
  why: string;
  stories: CitedStory[];
};

type Seed = {
  name: string;
  handle: string;
  why: string;
};

function remember(map: Map<string, FollowedPerson>, seed: Seed, story: CitedStory) {
  const key = seed.handle.toLowerCase();
  const existing = map.get(key);
  if (!existing) {
    map.set(key, {
      name: seed.name,
      handle: seed.handle,
      why: seed.why,
      stories: [story],
    });
    return;
  }
  if (!existing.stories.some((item) => item.slug === story.slug)) {
    existing.stories.push(story);
  }
  if (seed.why.length > existing.why.length) {
    existing.why = seed.why;
    existing.name = seed.name;
    existing.handle = seed.handle;
  }
}

function seedsFor(story: Pick<Story, "title" | "people" | "sources">): Seed[] {
  const authored = new Map(story.people.map((person) => [person.handle.toLowerCase(), person]));
  const seeds: Seed[] = story.people.map((person) => ({
    name: person.name,
    handle: person.handle,
    why: person.why,
  }));

  for (const source of story.sources) {
    if (source.type !== "x") continue;
    if (authored.has(source.handle.toLowerCase())) continue;
    seeds.push({
      name: source.name,
      handle: source.handle,
      why: `Cited from a post linked in “${story.title}”.`,
    });
  }
  return seeds;
}

/** One entry per X handle, across every visible story. */
export function aggregatePeople(
  stories: readonly Pick<Story, "slug" | "title" | "people" | "sources">[],
): FollowedPerson[] {
  const map = new Map<string, FollowedPerson>();
  for (const story of stories) {
    const citation = { slug: story.slug, title: story.title };
    for (const seed of seedsFor(story)) {
      remember(map, seed, citation);
    }
  }
  return [...map.values()].sort((a, b) => a.name.localeCompare(b.name, "en"));
}
