import { execFileSync } from "node:child_process";
import { existsSync, statSync } from "node:fs";
import path from "node:path";

const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;

/** UTC calendar day, matching the rest of the site's date handling. */
export function utcDay(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function git(root: string, args: string[]): string | null {
  try {
    return execFileSync("git", args, {
      cwd: root,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });
  } catch {
    return null;
  }
}

/** Days story files were added. `null` when git cannot be read. */
export function storyAddedOn(root = process.cwd()): Map<string, string> | null {
  const out = git(root, [
    "log",
    "--reverse",
    "--diff-filter=A",
    "--format=%cs",
    "--name-only",
    "--",
    "content/stories",
  ]);
  if (out === null) return null;

  const added = new Map<string, string>();
  let day = "";
  for (const line of out.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    if (ISO_DAY.test(trimmed)) {
      day = trimmed;
      continue;
    }
    if (!day || !trimmed.startsWith("content/stories/") || !trimmed.endsWith(".md")) continue;
    added.set(path.basename(trimmed, ".md"), day);
  }
  return added;
}

export type StoryTimes = {
  /** Commit time (ISO 8601 with offset) of the commit that added the story file. */
  added?: string;
  /** Commit time of the last commit that changed the story file. */
  changed?: string;
};

/**
 * When each story file was added and last changed, from git. A file with
 * uncommitted changes counts as changed at its modification time, so a local
 * preview shows the edit. Without git the map is empty.
 */
export function storyTimes(root = process.cwd()): Map<string, StoryTimes> {
  const times = new Map<string, StoryTimes>();
  const out = git(root, ["log", "--format=@%cI", "--name-only", "--", "content/stories"]);
  if (out === null) return times;

  let when = "";
  for (const line of out.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    if (trimmed.startsWith("@")) {
      when = trimmed.slice(1);
      continue;
    }
    if (!when || !trimmed.startsWith("content/stories/") || !trimmed.endsWith(".md")) continue;
    const slug = path.basename(trimmed, ".md");
    const entry = times.get(slug) ?? {};
    // git log runs newest first: the first sighting is the last change, the last is the add.
    entry.changed ??= when;
    entry.added = when;
    times.set(slug, entry);
  }

  const dirty = git(root, ["status", "--porcelain", "--", "content/stories"]);
  for (const line of dirty?.split("\n") ?? []) {
    const file = line.slice(3).trim();
    if (!file.endsWith(".md")) continue;
    const filePath = path.join(root, file);
    if (!existsSync(filePath)) continue;
    const slug = path.basename(file, ".md");
    const entry = times.get(slug) ?? {};
    entry.changed = statSync(filePath).mtime.toISOString();
    times.set(slug, entry);
  }
  return times;
}

function isTracked(relativePath: string, root: string): boolean {
  return git(root, ["ls-files", "--error-unmatch", "--", relativePath]) !== null;
}

/**
 * Add dates for the stories the header is allowed to see.
 * A file that is not committed yet uses its modification day, so a new
 * upload moves the header before the commit. A tracked file with no add
 * record keeps the filing date rather than the checkout's modification time.
 * Without git, the map is empty and the filing dates stand on their own.
 */
export function addedOnForVisible(
  stories: readonly { slug: string }[],
  root = process.cwd(),
): Map<string, string> {
  const added = storyAddedOn(root);
  if (!added) return new Map();

  for (const story of stories) {
    if (added.has(story.slug)) continue;
    const relativePath = path.join("content", "stories", `${story.slug}.md`);
    const filePath = path.join(root, relativePath);
    if (!existsSync(filePath) || isTracked(relativePath, root)) continue;
    added.set(story.slug, utcDay(statSync(filePath).mtime));
  }
  return added;
}
