import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 8000,
    assetsInlineLimit: 16 * 1024 * 1024,
  },
  esbuild: {
    target: 'es2022',
  },
});
