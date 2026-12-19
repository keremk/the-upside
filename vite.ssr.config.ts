import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { contentPlugin } from "./vite.content.ts";

/** Used only by scripts/prerender.mjs to render each route. Not the Worker build. */
export default defineConfig({
  plugins: [contentPlugin({ variants: true }), react()],
  appType: "custom",
});
