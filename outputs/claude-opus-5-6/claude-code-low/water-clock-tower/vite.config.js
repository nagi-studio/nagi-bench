import { defineConfig } from 'vite';

// 让 dist/index.html 双击（file://）即可运行：输出普通脚本而非 ES module，
// 因为浏览器会以 CORS 为由拒绝从 file:// 加载 type="module" 的脚本。
const classicScript = {
  name: 'classic-script',
  enforce: 'post',
  transformIndexHtml: {
    order: 'post',
    handler: (html) => html.replace(/<script type="module" crossorigin/g, '<script defer').replace(/<link rel="stylesheet" crossorigin/g, '<link rel="stylesheet"'),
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
    rollupOptions: { output: { format: 'iife' } },
  },
});
