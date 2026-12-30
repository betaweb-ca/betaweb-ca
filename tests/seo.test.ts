import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { it } from 'node:test'
import { headTags, metaFor, pages } from '../src/lib/seo.ts'

it('gives every indexed page a unique title, a sensible description and a canonical URL', () => {
  const indexed = pages.filter((p) => !p.noindex)
  assert.equal(new Set(indexed.map((p) => p.title)).size, indexed.length)
  for (const p of indexed) {
    assert.ok(p.description.length >= 60 && p.description.length <= 170, `${p.path}: ${p.description.length} characters`)
    assert.ok(headTags(p).some((t) => t.attrs.rel === 'canonical' && t.attrs.href === `https://betaweb.ca${p.path}`))
  }
})

it('keeps the client page and unknown addresses out of search', () => {
  for (const path of ['/clients', '/pay', '/nope']) assert.equal(metaFor(path).noindex, true)
})

it('sign-up links stay out of search but keep a link preview', () => {
  for (const path of ['/join', '/join/basic', '/join/premium']) {
    const tags = JSON.stringify(headTags(metaFor(path)))
    assert.match(tags, /noindex/)
    assert.match(tags, /og:title/)
  }
})

it('the sitemap page links to every indexed page', () => {
  const source = readFileSync('src/pages/Sitemap.tsx', 'utf8')
  for (const { path } of pages.filter((p) => !p.noindex && p.path !== '/sitemap' && !p.path.startsWith('/blog/'))) {
    assert.ok(source.includes(`['${path}',`), `${path} is missing from src/pages/Sitemap.tsx`)
  }
})
