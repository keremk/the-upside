/**
 * Node-only helpers for the pictures in public/media: their pixel sizes, and
 * sharp, which comes with Wrangler (through miniflare), so no extra dependency.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

/** The part of sharp's API this repo uses. sharp is not a direct dependency, so its own types are not on hand. */
type SharpImage = {
  metadata(): Promise<{ width?: number; height?: number }>;
  resize(options: { width: number; withoutEnlargement?: boolean }): SharpImage;
  webp(options: { quality: number; effort?: number }): SharpImage;
  png(): SharpImage;
  toFile(file: string): Promise<unknown>;
};
type Sharp = (input: string | Buffer, options?: { density?: number }) => SharpImage;

let sharpModule: Sharp | null = null;

/** sharp as installed for Wrangler's miniflare. */
export function loadSharp(root = process.cwd()): Sharp {
  if (sharpModule) return sharpModule;
  const fromRoot = createRequire(path.join(root, "package.json"));
  const fromWrangler = createRequire(fromRoot.resolve("wrangler/package.json"));
  const fromMiniflare = createRequire(fromWrangler.resolve("miniflare/package.json"));
  sharpModule = fromMiniflare("sharp") as Sharp;
  return sharpModule;
}

/** Every file under public/media, as site paths like /media/stories/x.jpg. Skips the _w copies. */
export function mediaFiles(root = process.cwd()): string[] {
  const base = path.join(root, "public", "media");
  const out: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      if (name.startsWith(".") || name === "_w") continue;
      const file = path.join(dir, name);
      if (statSync(file).isDirectory()) walk(file);
      else out.push(`/media/${path.relative(base, file).split(path.sep).join("/")}`);
    }
  };
  try {
    walk(base);
  } catch {
    return [];
  }
  return out.sort();
}

function svgSize(file: string): [number, number] | null {
  const head = readFileSync(file, "utf8").slice(0, 2000);
  const tag = /<svg\b[^>]*>/i.exec(head)?.[0] ?? "";
  const width = Number.parseFloat(/\swidth="([\d.]+)(px)?"/.exec(tag)?.[1] ?? "");
  const height = Number.parseFloat(/\sheight="([\d.]+)(px)?"/.exec(tag)?.[1] ?? "");
  if (width > 0 && height > 0) return [Math.round(width), Math.round(height)];
  const box = /viewBox="[\d.\-\s]*?([\d.]+)[\s,]+([\d.]+)"/.exec(tag);
  if (box) return [Math.round(Number(box[1])), Math.round(Number(box[2]))];
  return null;
}

const cache = new Map<string, { mtime: number; size: [number, number] | null }>();

/** Pixel size of each picture under public/media, keyed by site path. */
export async function mediaSizes(root = process.cwd()): Promise<Record<string, [number, number]>> {
  const sizes: Record<string, [number, number]> = {};
  for (const src of mediaFiles(root)) {
    const file = path.join(root, "public", src);
    const mtime = statSync(file).mtimeMs;
    let hit = cache.get(src);
    if (!hit || hit.mtime !== mtime) {
      let size: [number, number] | null = null;
      if (/\.svg$/i.test(src)) size = svgSize(file);
      else if (/\.(jpe?g|png|webp|gif)$/i.test(src)) {
        const meta = await loadSharp(root)(file).metadata();
        if (meta.width && meta.height) size = [meta.width, meta.height];
      }
      hit = { mtime, size };
      cache.set(src, hit);
    }
    if (hit.size) sizes[src] = hit.size;
  }
  return sizes;
}
