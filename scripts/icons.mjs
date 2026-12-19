#!/usr/bin/env node
// Renders public/favicon.svg to the PNG icons the page head links:
// icon-192.png and icon-512.png (search results, the feed, the publisher logo)
// and apple-touch-icon.png (180 px, iOS home screens). Google Search does not
// accept an SVG favicon. Run again after changing favicon.svg: node scripts/icons.mjs
import { readFileSync } from "node:fs";
import path from "node:path";
import { loadSharp } from "./media.ts";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const sharp = loadSharp(root);
const svg = readFileSync(path.join(root, "public", "favicon.svg"));

for (const [name, size] of [
  ["icon-192.png", 192],
  ["icon-512.png", 512],
  ["apple-touch-icon.png", 180],
]) {
  await sharp(svg, { density: Math.ceil((72 * size) / 32) })
    .resize({ width: size })
    .png()
    .toFile(path.join(root, "public", name));
  console.log(`public/${name} (${size}×${size})`);
}
