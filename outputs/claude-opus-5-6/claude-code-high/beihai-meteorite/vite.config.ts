import { defineConfig } from "vite";

export default defineConfig({
  // Relative URLs: the build plays from any sub-path, including a plain folder.
  base: "./",
  resolve: { dedupe: ["three"] },
  build: {
    target: "es2022",
    chunkSizeWarningLimit: 1500,
    // One local script that is valid both as a module and as a classic script
    // (see the file:// note in index.html).
    rolldownOptions: { output: { format: "iife" } },
  },
});
