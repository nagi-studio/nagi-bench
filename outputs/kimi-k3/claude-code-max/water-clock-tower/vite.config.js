// Vite config as plain .js so no temp config bundle needs to be written into
// the read-only node_modules directory.
export default {
  base: './',
  cacheDir: '.vite-cache',
  logLevel: 'warn',
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 4000,
  },
};
