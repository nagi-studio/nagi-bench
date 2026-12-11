import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const html = await readFile('dist/index.html', 'utf8')
const script = html.match(/<script[^>]+src="([^"]+)"[^>]*><\/script>/)
const style = html.match(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/)
if (!script || !style) throw new Error('Cannot locate Vite bundle in dist/index.html')
const asset = async (match) => readFile(join('dist', match[1]), 'utf8')
const code = await asset(script),
  css = await asset(style)
const licenses = await Promise.all(
  ['react', 'react-dom', 'scheduler', 'three'].map(
    async (name) => name + '\n' + (await readFile(join('node_modules', name, 'LICENSE'), 'utf8'))
  )
)
const page = html
  .replace(
    script[0],
    () => '<script type="module">\n' + code.replaceAll('</script', '<\\/script') + '\n</script>'
  )
  .replace(style[0], () => '<style>' + css + '</style>')
  .replace('</head>', () => '<!--\n' + licenses.join('\n') + '\n-->\n</head>')
await writeFile('dist/sunfall.html', page)
console.log('Created dist/sunfall.html')
