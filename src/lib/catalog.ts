import { visibleStories } from "./story-logic.ts";
import type { Story } from "./schema.ts";
import { visibleStories as bundled } from "virtual:stories";

export function getVisibleStories(): Story[] {
  return visibleStories(bundled);
}
