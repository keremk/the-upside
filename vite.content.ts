import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import type { Plugin, ViteDevServer } from "vite";
import { addedOnForVisible } from "./scripts/added-on.ts";
import { loadAllStories } from "./scripts/load-stories.ts";
import { latestEditionDate } from "./src/lib/edition-date.ts";
import { visibleStories } from "./src/lib/story-logic.ts";

const virtualId = "virtual:stories";
const resolved = "\0virtual:stories";

function renderStories(): string {
  const stories = visibleStories(loadAllStories());
  const editionDate = latestEditionDate(stories, addedOnForVisible(stories));
  return `export const visibleStories = ${JSON.stringify(stories)};\nexport const editionDate = ${JSON.stringify(editionDate)};`;
}

/** Stories are parsed in Node and handed to the client as data. Hidden samples stay out of the bundle. */
export function contentPlugin(): Plugin {
  return {
    name: "upside:content",
    resolveId(id) {
      if (id === virtualId) return resolved;
    },
    load(id) {
      if (id !== resolved) return;
      const root = process.cwd();
      const storiesDir = path.join(root, "content", "stories");
      this.addWatchFile(storiesDir);
      this.addWatchFile(path.join(root, "content", "edition.json"));
      if (existsSync(storiesDir)) {
        for (const file of readdirSync(storiesDir)) {
          if (file.endsWith(".md")) this.addWatchFile(path.join(storiesDir, file));
        }
      }
      return renderStories();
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
