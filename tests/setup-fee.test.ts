import assert from 'node:assert/strict'
import { it } from 'node:test'
import type Stripe from 'stripe'
import { processStripeEvent } from '../api/webhook.ts'
import { setupFeeDue } from '../src/server/setup-fee.ts'

const at = (iso: string) => Date.parse(iso) / 1000
const plan = (over: object = {}) =>
  ({
    id: 'sub_1',
    customer: 'cus_1',
    status: 'canceled',
    start_date: at('2027-01-10T15:00:00Z'),
    ended_at: at('2027-03-10T15:00:00Z'),
    metadata: { setup: 'waived', setup_fee: '249', setup_months: '6' },
    ...over,
  }) as unknown as Stripe.Subscription

it('the waived setup fee is due only when a plan ends within six months', () => {
  assert.equal(setupFeeDue(plan()), 249)
  assert.equal(setupFeeDue(plan({ ended_at: at('2027-07-10T14:59:50Z') })), null)
  assert.equal(setupFeeDue(plan({ ended_at: at('2027-09-10T15:00:00Z') })), null)
  assert.equal(setupFeeDue(plan({ status: 'active', ended_at: null })), null)
})

it('never charges clients who paid for setup, were forgiven, or signed up before the offer', () => {
  const m = plan().metadata
  for (const metadata of [{}, { plan: 'basic' }, { setup: 'paid' }, { ...m, setup_forgiven: 'true' }, { ...m, setup_invoice: 'in_1' }]) {
    assert.equal(setupFeeDue(plan({ metadata })), null)
  }
})

it('drafts one invoice, never sends it, and ignores repeated events', async () => {
  let current = plan()
  const invoices: Stripe.InvoiceCreateParams[] = []
  const items: Stripe.InvoiceItemCreateParams[] = []
  const stripe = {
    subscriptions: {
      retrieve: async () => current,
      update: async (_id: string, p: { metadata: object }) => (current = plan({ metadata: { ...current.metadata, ...p.metadata } })),
    },
    invoices: { create: async (p: Stripe.InvoiceCreateParams) => (invoices.push(p), { id: 'in_1' }) },
    invoiceItems: { create: async (p: Stripe.InvoiceItemCreateParams) => void items.push(p) },
  } as unknown as Stripe
  const event = { type: 'customer.subscription.deleted', data: { object: { id: 'sub_1' } } } as Stripe.Event
  const log = { info() {}, warn() {}, error() {} }
  await processStripeEvent(stripe, event, log)
  await processStripeEvent(stripe, event, log)
  assert.equal(invoices.length, 1)
  assert.equal(invoices[0].auto_advance, false)
  assert.equal(items.length, 1)
  assert.equal(items[0].amount, 24900)
})
