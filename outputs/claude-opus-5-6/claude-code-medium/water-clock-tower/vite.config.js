import { defineConfig } from 'vite';

// 产物打成单个经典脚本(IIFE)并用相对路径引用:
// 浏览器禁止 file:// 页面加载 ES module,这样处理后双击 dist/index.html 即可离线播放。
const classicScript = {
  name: 'classic-script',
  enforce: 'post',
  transformIndexHtml: {
    order: 'post',
    handler: (html) => html
      .replace(/<script type="module" crossorigin/g, '<script defer')
      .replace(/<link rel="stylesheet" crossorigin/g, '<link rel="stylesheet"'),
  },
};

export default defineConfig({
  base: './',
  plugins: [classicScript],
  build: {
    target: 'es2020',
    modulePreload: false,
    chunkSizeWarningLimit: 6000,
    rollupOptions: { output: { format: 'iife', inlineDynamicImports: true } },
  },
});
