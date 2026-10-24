import assert from 'node:assert/strict'
import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'
import react from '@vitejs/plugin-react'

// Keep the Node-only renderer separate from Cloudflare's Worker environments.
await build({
  configFile: false,
  plugins: [react()],
  publicDir: false,
  build: {
    ssr: 'src/entry-server.tsx',
    outDir: 'dist-ssr',
    emptyOutDir: true,
  },
})

const { paths, render } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href)
const output = resolve('dist')
const template = await readFile(resolve(output, 'index.html'), 'utf8')
const head = template.match(/<head>([\s\S]*?)<\/head>/)?.[1]
assert(head, 'Vite output is missing <head>')
assert.match(template, /<body>\s*<div id="root"><\/div>\s*<\/body>/, 'Unexpected Vite body: update the document renderer to preserve its content')

for (const path of [...paths, '/404']) {
  const html = render(path, head)
  const filename = path === '/' ? 'index.html' : `${path.slice(1)}.html`
  await writeFile(resolve(output, filename), html)
  console.log(`Prerendered ${path} → dist/${filename}`)
}
