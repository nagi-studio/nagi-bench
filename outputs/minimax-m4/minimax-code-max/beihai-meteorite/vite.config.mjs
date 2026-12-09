import { defineConfig } from "vite";

/**
 * Vite's default entry is `<script type="module" crossorigin>`, which browsers refuse to
 * load from file://. This plugin only rewrites that tag so the same dist/assets/*.js is
 * referenced as an ordinary deferred script (the bundle is built in IIFE form), and drops
 * the crossorigin attribute from the stylesheet link. The output stays a standard Vite
 * dist/: index.html plus local assets — nothing is inlined.
 *
 * The config is plain .mjs on purpose: node_modules is read-only here, and loading a
 * TypeScript config would make Vite try to write a temp file into it.
 */
function classicEntry() {
  return {
    name: "classic-entry",
    apply: "build",
    enforce: "post",
    transformIndexHtml(html) {
      return html
        .replace(/<script type="module" crossorigin src="([^"]+)"><\/script>/g, '<script defer src="$1"></script>')
        .replace(/<link rel="stylesheet" crossorigin href="([^"]+)">/g, '<link rel="stylesheet" href="$1">');
    },
  };
}

export default defineConfig({
  base: "./",
  cacheDir: ".vite",
  plugins: [classicEntry()],
  build: {
    target: "es2022",
    modulePreload: false,
    chunkSizeWarningLimit: 4000,
    rollupOptions: {
      output: {
        format: "iife",
      },
    },
  },
});
