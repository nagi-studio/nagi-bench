import { defineConfig } from 'vite'
import { readFileSync } from 'node:fs'

const notice = readFileSync(new URL('./node_modules/three/LICENSE', import.meta.url), 'utf8')

// A classic IIFE also loads from file://, where module fetches are restricted.
export default defineConfig({
  base: './',
  build: {
    target: 'es2022', cssCodeSplit: false,
    rollupOptions: { output: { format: 'iife', entryFileNames: 'assets/cosmos.js' } },
    chunkSizeWarningLimit: 900
  },
  plugins: [{
    name: 'local-script', apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler: html => html.replace(/ type="module"/g, ' defer').replace(/ crossorigin/g, '')
        .replace('</head>', '<!--\n' + notice + '-->\n</head>')
    }
  }]
})
