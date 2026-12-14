import { defineConfig } from 'vite';

// The finished piece is a single, directly openable HTML document.
// Vite still emits a conventional build; this only folds the local bundle in.
function inlineBundle() {
  return {
    name: 'inline-offline-bundle',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const html = bundle['index.html'];
      if (!html || html.type !== 'asset') return;
      let source = String(html.source);
      for (const [name, item] of Object.entries(bundle)) {
        if (item.type === 'chunk' && item.isEntry) {
          const escaped = item.code.replace(/<\/script/gi, '<\\/script');
          source = source.replace(
            new RegExp(`<script[^>]*src="[^"]*${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*><\\/script>`),
            () => `<script>document.addEventListener('DOMContentLoaded',()=>{${escaped}});</script>`,
          );
          delete bundle[name];
        } else if (item.type === 'asset' && name.endsWith('.css')) {
          source = source.replace(
            new RegExp(`<link[^>]*href="[^"]*${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*>`),
            () => `<style>${String(item.source)}</style>`,
          );
          delete bundle[name];
        }
      }
      html.source = source;
    },
  };
}

export default defineConfig({
  base: './',
  cacheDir: '.vite-cache',
  plugins: [inlineBundle()],
  build: {
    target: 'es2020',
    modulePreload: false,
    assetsInlineLimit: 100000000,
    rollupOptions: {
      output: {
        format: 'iife',
        entryFileNames: 'assets/app.js',
        assetFileNames: 'assets/[name][extname]',
      },
    },
  },
});
