import path from "node:path";
import type { Plugin } from "vite";
import { loadAllStories } from "./scripts/load-stories.ts";
import { visibleStories } from "./src/lib/story-logic.ts";

const virtualId = "virtual:stories";
const resolved = "\0virtual:stories";

/** Stories are parsed in Node and handed to the client as data. Hidden samples stay out of the bundle. */
export function contentPlugin(): Plugin {
  const load = () => {
    const stories = visibleStories(loadAllStories());
    return `export const visibleStories = ${JSON.stringify(stories)};`;
  };
  return {
    name: "upside:content",
    resolveId(id) {
      if (id === virtualId) return resolved;
    },
    load(id) {
      if (id === resolved) return load();
    },
    configureServer(server) {
      const dir = path.join(process.cwd(), "content");
      server.watcher.add(dir);
      const reload = (file: string) => {
        if (!file.includes(`${path.sep}content${path.sep}`)) return;
        const mod = server.moduleGraph.getModuleById(resolved);
        if (mod) void server.reloadModule(mod);
      };
      server.watcher.on("change", reload);
      server.watcher.on("add", reload);
      server.watcher.on("unlink", reload);
    },
  };
}
