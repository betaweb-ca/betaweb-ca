import assert from 'node:assert/strict'
import { it } from 'node:test'
import { handleLead } from '../api/lead.ts'
import type { Lead } from '../src/lib/lead.ts'

const form = { name: 'Sarah', phone: '(647) 555-0142', businessType: 'Bakery', goal: 'Take cake orders', plan: 'basic' }
const post = (body: unknown) => new Request('https://betaweb.ca/api/lead', { method: 'POST', body: JSON.stringify(body) })
const fail = async () => {
  throw new Error('down')
}

it('emails a valid lead', async () => {
  const got: Lead[] = []
  const add = async (l: Lead) => void got.push(l)
  const res = await handleLead(post({ ...form, name: '  Sarah ' }), add)
  assert.equal(res.status, 200)
  assert.equal(got.length, 1)
  assert.equal(got[0].name, 'Sarah')
})

it('names the fields that need fixing', async () => {
  const res = await handleLead(post({ name: '', phone: '123', email: 'nope' }), fail)
  assert.equal(res.status, 400)
  assert.deepEqual(Object.keys((await res.json()).fields).sort(), ['businessType', 'email', 'goal', 'name', 'phone'])
})

it('never reports success unless the email was sent', async () => {
  assert.equal((await handleLead(post(form), null)).status, 503)
  assert.equal((await handleLead(post(form), fail)).status, 502)
})

it('drops bot submissions', async () => {
  assert.equal((await handleLead(post({ ...form, website: 'http://spam' }), fail)).status, 200)
})
