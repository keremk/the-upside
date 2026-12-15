import profiles from "../../content/profiles.json" with { type: "json" };

export type Profile = {
  name: string;
  handle: string;
  avatar: string;
};

const directory = profiles as Record<string, Profile>;

export function profileFor(handle: string): Profile | undefined {
  return directory[handle.toLowerCase()];
}
