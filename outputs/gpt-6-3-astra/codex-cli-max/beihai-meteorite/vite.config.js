// A classic, deferred external entry also runs when index.html is opened from disk.
// Vite owns asset hashing and bundling. Nothing is copied into the page.
export default {
  base: './',
  cacheDir: '.vite-cache',
  build: {
    modulePreload: false,
    cssCodeSplit: false,
    rolldownOptions: {output:{format:'iife'}},
    chunkSizeWarningLimit: 850
  },
  plugins: [{
    name: 'local-cinema-entry',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        return html.replace('<script type="module" crossorigin src=', '<script defer src=')
          .replace('<link rel="stylesheet" crossorigin href=', '<link rel="stylesheet" href=')
      }
    }
  }]
}
