// An optional offline artifact. Vite still serves the normal project during development.
import { readFileSync, writeFileSync } from 'node:fs'
const read = (file) => readFileSync(file, 'utf8')
const html = read('dist/index.html')
const inline = html
  .replace(
    /<script type="module" crossorigin src="([^"]+)"><\/script>/,
    (_, name) =>
      '<script type="module">' + read('dist' + name).replace(/<\/script/gi, '<\\/script') + '</script>'
  )
  .replace(
    /<link rel="stylesheet" crossorigin href="([^"]+)">/,
    (_, name) => '<style>' + read('dist' + name) + '</style>'
  )
if (
  inline.includes('src="/assets/') ||
  !inline.includes('<style>') ||
  !inline.includes('<script type="module">')
)
  throw Error('Unexpected Vite HTML')
const notices = ['react', 'react-dom', 'scheduler', 'three'].map(
  (name) => name + '\n' + read('node_modules/' + name + '/LICENSE')
)
writeFileSync('dist/sirocco.html', inline + '\n<!--\n' + notices.join('\n') + '\n-->\n')
