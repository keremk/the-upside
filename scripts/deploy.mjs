#!/usr/bin/env node
// Code deploys, run only from this machine. Nothing deploys from GitHub.
// There is no staging site: review on this laptop (`pnpm dev`), then deploy.
//   pnpm deploy:production   check, then deploy the-upside
//   pnpm rollback:production return that Worker to its previous version
//   pnpm deploy:www          the www -> apex redirect Worker
// Add --dry-run to a deploy to build and let Wrangler check the upload without
// sending it (the uncommitted-changes rule is skipped, since nothing goes out).
// After a production deploy, the pages that changed are sent to IndexNow
// (scripts/indexnow.mjs). An IndexNow failure is logged, not fatal.
import { execFileSync, spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { siteConfig } from "../site.config.ts";
import { changedUrls, indexNowKey, keyIsLive, liveSitemap, submit } from "./indexnow.mjs";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const [target, ...rest] = process.argv.slice(2);
const dryRun = rest.includes("--dry-run");
const WORKERS = { production: "the-upside" };

const git = (...args) => execFileSync("git", args, { cwd: repoRoot, encoding: "utf8" }).trim();
function run(cmd, args, env = {}) {
  console.log(`\n$ ${cmd} ${args.join(" ")}`);
  const result = spawnSync(cmd, args, { cwd: repoRoot, stdio: "inherit", env: { ...process.env, ...env } });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

if (target === "rollback") {
  run("pnpm", ["exec", "wrangler", "rollback", "--name", WORKERS.production, "--message", "pnpm rollback:production"]);
  process.exit(0);
}

if (!(target in WORKERS) && target !== "www") {
  console.error("usage: node scripts/deploy.mjs production|www [--dry-run] | rollback");
  process.exit(2);
}

const dirty = git("status", "--porcelain");
if (dirty && !dryRun) {
  console.error(`Refusing to deploy with uncommitted changes:\n${dirty}\nCommit them first, so the deployment matches a commit.`);
  process.exit(1);
}
const commit = git("rev-parse", "--short=12", "HEAD");
const subject = git("log", "-1", "--format=%s");
const message = `${commit}${dirty ? "-dirty" : ""} ${subject}`.slice(0, 100);

if (target === "www") {
  run("pnpm", [
    "exec",
    "wrangler",
    "deploy",
    "-c",
    "wrangler.www.jsonc",
    "--tag",
    commit,
    "--message",
    message,
    ...(dryRun ? ["--dry-run"] : []),
  ]);
  console.log(
    dryRun
      ? `\nDry run of the-upside-www at ${commit}.`
      : `\nDeployed the-upside-www at ${commit}. www.${siteConfig.domain} redirects to https://${siteConfig.domain}.`,
  );
  process.exit(0);
}

run("pnpm", ["check"]);
// Read before the deploy replaces it: the difference is what IndexNow hears about.
const before = dryRun ? undefined : await liveSitemap();
run("pnpm", ["exec", "wrangler", "deploy", "--tag", commit, "--message", message, ...(dryRun ? ["--dry-run"] : [])]);

if (!dryRun) {
  const built = path.join(repoRoot, "dist", "client");
  const key = indexNowKey(built);
  if (!key) console.warn("IndexNow: no key file in dist/client; skipped.");
  else if (before === undefined) console.warn("IndexNow: could not read the live sitemap before deploying; skipped.");
  else if (!(await keyIsLive(key))) console.warn("IndexNow: the key file is not live yet; skipped. Search engines still find the pages through the sitemap.");
  else {
    const urls = changedUrls(before, readFileSync(path.join(built, "sitemap.xml"), "utf8"));
    for (const line of await submit(urls, key)) console.log(line);
  }
}
console.log(
  dryRun
    ? `\nDry run of ${WORKERS[target]} at ${commit}.`
    : `\nDeployed ${WORKERS[target]} at ${commit} on https://${siteConfig.domain}. To undo: pnpm rollback:production`,
);
