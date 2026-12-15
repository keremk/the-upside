#!/usr/bin/env node
// Content check: every story file, profile avatar, and the domain written in
// the Wrangler configs. Then the behavior tests in tests/.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { siteConfig } from "../site.config.ts";
import { loadAllStories } from "./load-stories.ts";
import profiles from "../content/profiles.json" with { type: "json" };

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");

loadAllStories();

const directory = profiles;
for (const [key, profile] of Object.entries(directory)) {
  if (key !== key.toLowerCase()) {
    console.error(`Profile key "${key}" must be lowercase.`);
    process.exit(1);
  }
  if (!profile.avatar?.startsWith("/")) {
    console.error(`Profile @${key} is missing an avatar path.`);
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
