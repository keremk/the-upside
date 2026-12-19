/// <reference types="vite/client" />

declare module "virtual:stories" {
  import type { Story } from "./lib/schema.ts";
  import type { StoryStamp } from "./lib/story-dates.ts";
  export const visibleStories: Story[];
  /** Newest day a visible story was filed or its file was added. Null when nothing is listed. */
  export const editionDate: string | null;
  /** Publication and last-change times per story slug, from git. */
  export const storyStamps: Record<string, StoryStamp>;
  /** Pixel size [width, height] of each picture under public/media, keyed by site path. */
  export const mediaSizes: Record<string, [number, number]>;
  /** True when the build writes the WebP copies that srcset lists. */
  export const imageVariants: boolean;
}
