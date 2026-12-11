// Inline the classic script so the export also works when opened over file://.
export default {
  base: './',
  cacheDir: '.vite-cache',
  build: {
    target:'es2020', cssCodeSplit:false, modulePreload:false, chunkSizeWarningLimit:1200,
    rollupOptions: { output: { format:'iife', codeSplitting:false } }
  },
  plugins:[{
    name:'standalone',
    enforce:'post',
    generateBundle(_,bundle) {
      const page=bundle['index.html']
      if(!page)return
      let script='';page.source=page.source.replace(/<script[^>]*src="\.\/([^"]+)"[^>]*><\/script>/g,(_,id)=>{
        const js=bundle[id].code.replace(/<\/script/gi,'<\\/script')
        script=js; delete bundle[id]; return ''
      })
      page.source=page.source.replace('</body>',()=>'<script>'+script+'</script></body>')
    }
  }]
}
