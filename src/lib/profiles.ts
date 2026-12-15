import profiles from "../../content/profiles.json" with { type: "json" };
import type { CategorySlug } from "../../site.config.ts";
import type { ProfileRecord } from "./schema.ts";

export type Profile = ProfileRecord;

const directory = profiles as Record<string, Profile>;

export function profileFor(handle: string): Profile | undefined {
  return directory[handle.toLowerCase()];
}

function byName(a: Profile, b: Profile): number {
  return a.name.localeCompare(b.name, "en");
}

function listed(): Profile[] {
  return Object.values(directory).filter((profile) => (profile.categories?.length ?? 0) > 0 || profile.group);
}

export function profilesInCategory(slug: CategorySlug): Profile[] {
  return listed()
    .filter((profile) => profile.categories?.includes(slug))
    .sort(byName);
}

/** Field pages show a short row: primary field first, then the most specific notes. */
export function fieldPreview(slug: CategorySlug, limit = 6): Profile[] {
  const people = listed().filter((profile) => profile.categories?.includes(slug));
  return [...people]
    .sort((a, b) => {
      const aPrimary = a.categories?.[0] === slug ? 1 : 0;
      const bPrimary = b.categories?.[0] === slug ? 1 : 0;
      if (aPrimary !== bPrimary) return bPrimary - aPrimary;
      const substance = (b.why?.length ?? 0) - (a.why?.length ?? 0);
      if (substance !== 0) return substance;
      return byName(a, b);
    })
    .slice(0, limit);
}

export function labResearchers(): Profile[] {
  return listed()
    .filter((profile) => profile.group === "lab-researchers")
    .sort(byName);
}
