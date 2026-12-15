/** How a story sits in the 12-column week grid. */
export type BentoRole = "feature" | "pair" | "half" | "full";

/**
 * One 8-span feature beside a pair of 4-spans, then three 4-spans.
 * A short last row uses 6-spans or a single 12-span so it still fills the grid.
 */
export function bentoRole(index: number, count: number): BentoRole {
  const cycle = 6;
  const complete = Math.floor(count / cycle) * cycle;
  if (index < complete) return index % cycle === 0 ? "feature" : "pair";
  const rest = count - complete;
  const offset = index - complete;
  if (rest === 1) return "full";
  if (rest === 2 || rest === 4) return "half";
  if (rest === 5 && offset === 0) return "feature";
  if (rest === 5 && offset >= 3) return "half";
  return "pair";
}

export function bentoColumns(role: BentoRole): number {
  if (role === "feature") return 8;
  if (role === "half") return 6;
  if (role === "full") return 12;
  return 4;
}

export function bentoClass(role: BentoRole): string {
  if (role === "feature") return "bento-item feature";
  if (role === "half") return "bento-item span-6";
  if (role === "full") return "bento-item span-12";
  return "bento-item";
}
