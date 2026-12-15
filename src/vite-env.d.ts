/// <reference types="vite/client" />

declare module "virtual:stories" {
  import type { Story } from "./lib/schema.ts";
  export const visibleStories: Story[];
}
