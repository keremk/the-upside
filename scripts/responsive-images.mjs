#!/usr/bin/env node
// Writes smaller WebP copies of every raster picture in public/media into the
// client build, at the widths in src/lib/image-widths.ts:
//   public/media/stories/x.jpg -> <out>/media/_w/{480,800,1200,1600}/stories/x.webp
//   public/media/avatars/y.jpg -> <out>/media/_w/{96,192}/avatars/y.webp
// Pages list them in srcset (src/lib/images.ts). Encoded copies are cached in
// node_modules/.cache/upside-images, keyed by the source file's size and
// modification time, so a build only encodes new or changed pictures.
// Run from the Vite build (closeBundle) before the prerender.
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { cpus } from "node:os";
import path from "node:path";
import { variantPath, variantWidths } from "../src/lib/image-widths.ts";
import { loadSharp, mediaFiles, mediaSizes } from "./media.ts";

const outDir = process.argv[2];
if (!outDir) {
  console.error("usage: node scripts/responsive-images.mjs <client-out-dir>");
  process.exit(2);
}

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const cacheDir = path.join(root, "node_modules", ".cache", "upside-images");
const manifestFile = path.join(cacheDir, "manifest.json");
const sharp = loadSharp(root);
const sizes = await mediaSizes(root);

let manifest = {};
try {
  manifest = JSON.parse(readFileSync(manifestFile, "utf8"));
} catch {
  manifest = {};
}

const jobs = [];
for (const src of mediaFiles(root)) {
  const size = sizes[src];
  if (!size) continue;
  const file = path.join(root, "public", src);
  const stat = statSync(file);
  const key = `${stat.size}:${Math.round(stat.mtimeMs)}`;
  for (const width of variantWidths(src, size[0])) {
    jobs.push({ src, file, key, width, rel: variantPath(src, width).slice(1) });
  }
}

let encoded = 0;
async function run(job) {
  const cached = path.join(cacheDir, job.rel);
  if (manifest[job.rel] !== job.key || !existsSync(cached)) {
    mkdirSync(path.dirname(cached), { recursive: true });
    await sharp(job.file)
      .resize({ width: job.width, withoutEnlargement: true })
      .webp({ quality: job.src.startsWith("/media/avatars/") ? 80 : 78, effort: 5 })
      .toFile(cached);
    manifest[job.rel] = job.key;
    encoded += 1;
  }
  const target = path.join(outDir, job.rel);
  mkdirSync(path.dirname(target), { recursive: true });
  copyFileSync(cached, target);
}

const queue = [...jobs];
const workers = Array.from({ length: Math.max(2, Math.min(8, cpus().length)) }, async () => {
  while (queue.length > 0) await run(queue.shift());
});
await Promise.all(workers);

mkdirSync(cacheDir, { recursive: true });
writeFileSync(manifestFile, JSON.stringify(manifest));
console.log(`Image copies: ${jobs.length} written to media/_w (${encoded} newly encoded).`);
