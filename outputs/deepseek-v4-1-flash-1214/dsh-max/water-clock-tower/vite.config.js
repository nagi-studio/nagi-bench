import { defineConfig } from 'vite';

// Base is relative so the built dist/index.html works from any sub-path or
// static file server without network access. Rapier's WASM is inlined in its
// JS bundle; every texture is painted on a canvas at runtime.
export default defineConfig({
  base: './',
  build: {
    target: 'es2022',
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    chunkSizeWarningLimit: 3000,
  },
  server: { host: '127.0.0.1', port: 5173 },
});
