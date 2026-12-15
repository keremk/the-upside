import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { storySchema, type Story } from "../src/lib/schema.ts";
import { compareStories, visibleStories } from "../src/lib/story-logic.ts";

const STORIES_DIR = path.join(process.cwd(), "content", "stories");
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function loadAllStories(): Story[] {
  if (!existsSync(STORIES_DIR)) return [];

  const files = readdirSync(STORIES_DIR)
    .filter((file) => file.endsWith(".md"))
    .sort();

  return files.map((file) => parseStoryFile(file)).sort(compareStories);
}

export function getVisibleStories(): Story[] {
  return visibleStories(loadAllStories());
}

export function parseStoryFile(file: string): Story {
  const slug = file.slice(0, -3);
  if (!SLUG.test(slug)) {
    throw new Error(
      `Invalid story filename ${file}. Use lowercase words and hyphens, like a-clear-title.md.`,
    );
  }

  const raw = readFileSync(path.join(STORIES_DIR, file), "utf8");
  const parsed = matter(raw);
  const result = storySchema.safeParse(parsed.data);
  if (!result.success) {
    const details = result.error.issues
      .map((issue) => `${issue.path.join(".") || "story"}: ${issue.message}`)
      .join("\n");
    throw new Error(`Invalid story ${file}\n${details}`);
  }

  const story: Story = {
    ...result.data,
    slug,
    body: parsed.content.trim(),
  };

  const image = story.hero?.image;
  if (image?.startsWith("/")) {
    const asset = path.join(process.cwd(), "public", image);
    if (!existsSync(asset)) {
      throw new Error(`Missing hero file for ${file}: public${image}`);
    }
  }

  return story;
}
