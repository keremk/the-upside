/**
 * Publication times for search engines. `date` is the day a story is filed
 * here; `originalDate` is when the work was reported and is shown on the page,
 * not given to search engines as the article's date.
 */
export type StoryStamp = {
  /** When the story went on this site: the filing commit's time on the filing day, else the filing day. */
  published: string;
  /** The last change to the story file, never earlier than `published`. */
  modified: string;
};

export function storyStamp(date: string, times?: { added?: string; changed?: string }): StoryStamp {
  const published = times?.added && times.added.slice(0, 10) === date ? times.added : date;
  const changed = times?.changed;
  const modified = changed && Date.parse(changed) > Date.parse(published) ? changed : published;
  return { published, modified };
}

/** The newest of several ISO dates or times, or undefined for none. */
export function newest(values: readonly (string | undefined)[]): string | undefined {
  let best: string | undefined;
  for (const value of values) {
    if (value && (!best || Date.parse(value) > Date.parse(best))) best = value;
  }
  return best;
}
