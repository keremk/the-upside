import { visibleStories } from "./story-logic.ts";
import type { Story } from "./schema.ts";
import { editionDate, visibleStories as bundled } from "virtual:stories";

export function getVisibleStories(): Story[] {
  return visibleStories(bundled);
}

/** The header date: the latest day visible content was filed or added. */
export function getEditionDate(): string | null {
  return editionDate;
}
