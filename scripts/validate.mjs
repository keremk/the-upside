#!/usr/bin/env node
// Content check: every story file, profile avatar, and the domain written in
// the Wrangler configs. Then the behavior tests in tests/.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import editionFile from "../content/edition.json" with { type: "json" };
import profiles from "../content/profiles.json" with { type: "json" };
import { siteConfig } from "../site.config.ts";
import { editionSchema, profileSchema } from "../src/lib/schema.ts";
import { visibleStories } from "../src/lib/story-logic.ts";
import { loadAllStories } from "./load-stories.ts";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");

const stories = loadAllStories();
const editionParsed = editionSchema.safeParse(editionFile);
if (!editionParsed.success) {
  const details = editionParsed.error.issues.map((issue) => issue.message).join("\n");
  console.error(`Invalid content/edition.json\n${details}`);
  process.exit(1);
}
const lead = visibleStories(stories).find((story) => story.slug === editionParsed.data.lead);
if (!lead) {
  console.error(
    `content/edition.json lead "${editionParsed.data.lead}" must be the slug of a story on the site.`,
  );
  process.exit(1);
}

const directory = profiles;
for (const [key, profile] of Object.entries(directory)) {
  if (key !== key.toLowerCase()) {
    console.error(`Profile key "${key}" must be lowercase.`);
    process.exit(1);
  }
  const parsed = profileSchema.safeParse(profile);
  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `${issue.path.join(".") || "profile"}: ${issue.message}`)
      .join("\n");
    console.error(`Invalid profile @${key}\n${details}`);
    process.exit(1);
  }
  if (parsed.data.handle.toLowerCase() !== key) {
    console.error(`Profile key "${key}" must match handle @${parsed.data.handle}.`);
    process.exit(1);
  }
  const file = path.join(root, "public", profile.avatar);
  if (!existsSync(file)) {
    console.error(`Missing avatar for @${key}: public${profile.avatar}`);
    process.exit(1);
  }
}

for (const [file, pattern] of [
  ["wrangler.jsonc", siteConfig.domain],
  ["wrangler.www.jsonc", `www.${siteConfig.domain}`],
]) {
  const source = readFileSync(path.join(root, file), "utf8");
  const needle = `"pattern": "${pattern}"`;
  if (!source.includes(needle)) {
    console.error(`${file} must name ${pattern}, matching domain in site.config.ts.`);
    process.exit(1);
  }
}

const tests = spawnSync(process.execPath, ["--test", "tests/content.test.ts"], {
  cwd: root,
  stdio: "inherit",
});
if (tests.status !== 0) process.exit(tests.status ?? 1);
console.log(`Validated ${Object.keys(directory).length} profiles and the ${siteConfig.domain} routes.`);
