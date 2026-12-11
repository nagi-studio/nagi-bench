import {defineConfig} from "vite"
export default defineConfig({
  base:'./',
  build: {chunkSizeWarningLimit:650,modulePreload:false, rollupOptions:{output:{format:"iife"}}},
  plugins:[{name:'direct-file',transformIndexHtml:{order:'post',handler:html=>html.replace('type="module" crossorigin','defer').replace(/ crossorigin/g,'')}}]
})
