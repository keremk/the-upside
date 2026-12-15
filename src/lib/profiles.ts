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

export function labResearchers(): Profile[] {
  return listed()
    .filter((profile) => profile.group === "lab-researchers")
    .sort(byName);
}
