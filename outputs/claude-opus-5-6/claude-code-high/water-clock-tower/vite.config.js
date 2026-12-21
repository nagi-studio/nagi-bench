import { defineConfig } from 'vite';

// 让 dist/index.html 双击（file://）也能直接运行：
// 产物打成单个经典脚本，去掉 file:// 下会被 CORS 拦截的 type="module" 与 crossorigin。
const classicScript = {
  name: 'classic-script',
  enforce: 'post',
  transformIndexHtml: {
    order: 'post',
    handler: (html) => html.replace(/<script type="module"( crossorigin)?/g, '<script defer').replace(/<link rel="stylesheet" crossorigin/g, '<link rel="stylesheet"'),
  },
};

export default defineConfig({
  base: './',
  plugins: [classicScript],
  build: {
    target: 'es2022',
    modulePreload: false,
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 6000,
    rollupOptions: { output: { format: 'iife', entryFileNames: 'assets/[name].js', assetFileNames: 'assets/[name][extname]' } },
  },
});
