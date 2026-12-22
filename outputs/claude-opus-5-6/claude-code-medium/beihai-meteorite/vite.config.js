import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  resolve: { preserveSymlinks: true, dedupe: ["three"] },
  build: { target: "es2022", chunkSizeWarningLimit: 2000, assetsInlineLimit: 0 },
});
