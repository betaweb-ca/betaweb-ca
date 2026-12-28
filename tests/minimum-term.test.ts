import assert from 'node:assert/strict'
import { it } from 'node:test'
import type Stripe from 'stripe'
import { handleCheckout } from '../api/checkout.ts'
import { processStripeEvent } from '../api/webhook.ts'
import { addMonths, correctedCancelAt } from '../src/server/minimum-term.ts'

const at = (iso: string) => Date.parse(iso) / 1000
const start = at('2026-12-22T15:00:00Z')
const month = (n: number) => addMonths(start, n)
const quiet = { info() {}, warn() {}, error() {} }
const plan = (over: object = {}) =>
  ({
    id: 'sub_1',
    status: 'active',
    customer: 'cus_1',
    billing_cycle_anchor: start,
    cancel_at: null,
    metadata: { plan: 'website-59', minimum_months: '6' },
    ...over,
  }) as unknown as Stripe.Subscription

it('moves early cancellations to month six and leaves everything else alone', () => {
  assert.equal(correctedCancelAt(plan({ cancel_at: month(1) })), at('2027-06-22T15:00:00Z'))
  assert.equal(correctedCancelAt(plan()), null)
  assert.equal(correctedCancelAt(plan({ cancel_at: month(6) })), null)
  assert.equal(correctedCancelAt(plan({ cancel_at: month(9) })), null)
  assert.equal(correctedCancelAt(plan({ cancel_at: month(1), status: 'canceled' })), null)
  assert.equal(correctedCancelAt(plan({ cancel_at: month(1), metadata: {} })), null)
  assert.equal(correctedCancelAt(plan({ cancel_at: month(1), metadata: { plan: 'basic' } })), null)
  assert.equal(
    correctedCancelAt(plan({ cancel_at: month(1), metadata: { plan: 'website-59', minimum_months: '6', minimum_waived: 'true' } })),
    null,
  )
})

it('matches month-end billing dates', () => {
  assert.equal(addMonths(at('2026-08-31T10:00:00Z'), 6), at('2027-02-28T10:00:00Z'))
})

it('updates Stripe once, then stays quiet when the correction comes back as an event', async () => {
  let current = plan({ cancel_at: month(1) })
  const updates: object[] = []
  const stripe = {
    subscriptions: {
      retrieve: async () => current,
      update: async (_id: string, params: { cancel_at: number }) => {
        updates.push(params)
        current = plan({ cancel_at: params.cancel_at })
      },
    },
  } as unknown as Stripe
  const event = { type: 'customer.subscription.updated', data: { object: { id: 'sub_1' } } } as unknown as Stripe.Event
  await processStripeEvent(stripe, event, quiet)
  await processStripeEvent(stripe, event, quiet)
  assert.deepEqual(updates, [{ cancel_at: month(6), proration_behavior: 'none' }])
})

it('asks for the terms checkbox, and only drops it when Stripe has no terms URL', async () => {
  const run = async (message?: string) => {
    const calls: Stripe.Checkout.SessionCreateParams[] = []
    const stripe = {
      checkout: {
        sessions: {
          create: async (p: Stripe.Checkout.SessionCreateParams) => {
            calls.push(p)
            if (message && calls.length === 1) throw new Error(message)
            return { url: 'https://checkout.stripe.com/x' }
          },
        },
      },
    } as unknown as Stripe
    const config = { secretKey: 'x', webhookSecret: null, automaticTax: false, taxBehavior: 'exclusive' as const }
    const res = await handleCheckout(new Request('https://betaweb.ca/api/checkout', { method: 'POST' }), { stripe, config })
    return { status: res.status, calls }
  }
  const normal = await run()
  assert.equal(normal.calls.length, 1)
  assert.equal(normal.calls[0].consent_collection?.terms_of_service, 'required')
  const noUrl = await run('Account has no Terms of service URL')
  assert.equal(noUrl.status, 200)
  assert.equal(noUrl.calls[1].consent_collection, undefined)
  assert.match(JSON.stringify(noUrl.calls[1].custom_text), /By subscribing you agree/)
  assert.equal((await run('card network down')).status, 500)
})
