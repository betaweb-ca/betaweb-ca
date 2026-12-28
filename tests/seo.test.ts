import assert from 'node:assert/strict'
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
