// Runs after `vite build`. Renders every page in src/lib/seo.ts to its own HTML file, so search
// engines and AI tools can read the site without running JavaScript. Also writes the sitemap and llms.txt.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const dist = path.resolve('dist')
const out = path.resolve('node_modules/.prerender')
await build({ logLevel: 'warn', build: { ssr: 'src/prerender.tsx', outDir: out, emptyOutDir: true, copyPublicDir: false } })
const site = await import(pathToFileURL(path.join(out, 'prerender.js')).href)

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const slots = ['<!--seo-->', '<div id="root"></div>']
for (const slot of slots) if (!template.includes(slot)) throw new Error(`index.html is missing ${slot}`)

for (const page of site.paths) {
  const { head, body } = await site.render(page)
  const html = template.replace(slots[0], () => head).replace(slots[1], () => `<div id="root">${body}</div>`)
  const file = path.join(dist, page === '/' ? 'index.html' : `${page.slice(1)}.html`)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, html)
}
fs.writeFileSync(path.join(dist, 'sitemap.xml'), site.sitemap())
fs.writeFileSync(path.join(dist, 'llms.txt'), site.llmsTxt())
console.log(`Prerendered ${site.paths.length} pages`)
