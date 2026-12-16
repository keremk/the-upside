/// <reference types="vite/client" />

declare module "virtual:stories" {
  import type { Story } from "./lib/schema.ts";
  export const visibleStories: Story[];
  /** Newest day a visible story was filed or its file was added. Null when nothing is listed. */
  export const editionDate: string | null;
}
