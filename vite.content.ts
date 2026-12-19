import { existsSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import type { Plugin, ViteDevServer } from "vite";
import { addedOnForVisible, storyTimes } from "./scripts/added-on.ts";
import { loadAllStories } from "./scripts/load-stories.ts";
import { mediaSizes } from "./scripts/media.ts";
import { latestEditionDate } from "./src/lib/edition-date.ts";
import { storyStamp } from "./src/lib/story-dates.ts";
import { visibleStories } from "./src/lib/story-logic.ts";

const virtualId = "virtual:stories";
const resolved = "\0virtual:stories";

async function renderStories(variants: boolean): Promise<string> {
  const stories = visibleStories(loadAllStories());
  const editionDate = latestEditionDate(stories, addedOnForVisible(stories));
  const times = storyTimes();
  const stamps = Object.fromEntries(stories.map((story) => [story.slug, storyStamp(story.date, times.get(story.slug))]));
  const sizes = await mediaSizes();
  return [
    `export const visibleStories = ${JSON.stringify(stories)};`,
    `export const editionDate = ${JSON.stringify(editionDate)};`,
    `export const storyStamps = ${JSON.stringify(stamps)};`,
    `export const mediaSizes = ${JSON.stringify(sizes)};`,
    `export const imageVariants = ${JSON.stringify(variants)};`,
  ].join("\n");
}

/**
 * Files the virtual module depends on. Dev import analysis resolves every
 * `addWatchFile` path as a module import, so this list is files only.
 * The stories directory itself is watched by the dev server, not imported.
 */
export function contentWatchFiles(root = process.cwd()): string[] {
  const storiesDir = path.join(root, "content", "stories");
  const files = [path.join(root, "content", "edition.json")];
  if (existsSync(storiesDir)) {
    for (const name of readdirSync(storiesDir)) {
      if (!name.endsWith(".md")) continue;
      const file = path.join(storiesDir, name);
      if (statSync(file).isFile()) files.push(file);
    }
  }
  return files.filter((file) => statSync(file).isFile());
}

/**
 * Stories are parsed in Node and handed to the client as data. Hidden samples stay out of the bundle.
 * `variants` says whether the build writes the WebP copies that srcset lists. It is on for the
 * production build and its prerender, and off for `pnpm dev`, which serves public/ as it is.
 */
export function contentPlugin({ variants = false }: { variants?: boolean } = {}): Plugin {
  return {
    name: "upside:content",
    resolveId(id) {
      if (id === virtualId) return resolved;
    },
    async load(id) {
      if (id !== resolved) return;
      for (const file of contentWatchFiles()) this.addWatchFile(file);
      return renderStories(variants);
    },
    configureServer(server) {
      const dir = path.join(process.cwd(), "content");
      server.watcher.add(dir);
      const reload = (file: string) => {
        if (!file.includes(`${path.sep}content${path.sep}`)) return;
        invalidateStories(server);
      };
      server.watcher.on("change", reload);
      server.watcher.on("add", reload);
      server.watcher.on("unlink", reload);
    },
  };
}

function invalidateStories(server: ViteDevServer): void {
  const clientModule = server.moduleGraph.getModuleById(resolved);
  if (clientModule) void server.reloadModule(clientModule);
  for (const environment of Object.values(server.environments)) {
    const mod = environment.moduleGraph.getModuleById(resolved);
    if (mod) void environment.reloadModule(mod);
  }
}
