import assert from 'node:assert/strict'
import { it } from 'node:test'
import type Stripe from 'stripe'
import { leftEarly } from '../src/server/early-leave.ts'

const at = (iso: string) => Date.parse(iso) / 1000
const plan = (over: object = {}) =>
  ({
    status: 'canceled',
    start_date: at('2027-01-10T15:00:00Z'),
    ended_at: at('2027-03-10T15:00:00Z'),
    metadata: { early_months: '6' },
    ...over,
  }) as unknown as Stripe.Subscription

it('flags only plans that end within six months', () => {
  assert.equal(leftEarly(plan()), true)
  assert.equal(leftEarly(plan({ ended_at: at('2027-07-10T14:59:50Z') })), false)
  assert.equal(leftEarly(plan({ ended_at: at('2027-09-10T15:00:00Z') })), false)
  assert.equal(leftEarly(plan({ status: 'active', ended_at: null })), false)
})

it('never flags clients who signed up before these terms', () => {
  for (const metadata of [{}, { plan: 'basic' }]) assert.equal(leftEarly(plan({ metadata })), false)
})
