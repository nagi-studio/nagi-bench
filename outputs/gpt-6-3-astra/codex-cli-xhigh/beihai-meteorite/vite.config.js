// A single classic entry keeps Vite's hashed assets usable with both file: and HTTP.
export default {
  cacheDir: '.vite',
  base: './',
  build: {
    modulePreload: false,
    cssCodeSplit: false,
    chunkSizeWarningLimit: 900,
    rolldownOptions: {output:{format:'iife'}}
  },
  plugins:[{
    name:'local-playback',
    apply:'build',
    transformIndexHtml:{order:'post',handler(html){
      return html.replace(/<script type="module" crossorigin /g,'<script defer ')
                 .replace(/<link rel="stylesheet" crossorigin /g,'<link rel="stylesheet" ')
    }}
  }]
}
