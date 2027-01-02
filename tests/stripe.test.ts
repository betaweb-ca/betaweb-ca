import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import Stripe from 'stripe'
import { handleCheckout } from '../api/checkout.ts'
import { handleWebhook } from '../api/webhook.ts'
import {
  TAX_CODE_WEBSITE,
  getStripeConfig,
  type StripeServerConfig,
} from '../src/server/stripe.ts'

const TEST_SECRET_KEY = 'sk_test_unit_test_key_000000000000'
const TEST_WEBHOOK_SECRET = 'whsec_unit_test_signing_secret_000000'
const ORIGIN = 'https://betaweb.ca'

function makeConfig(overrides: Partial<StripeServerConfig> = {}): StripeServerConfig {
  return {
    secretKey: TEST_SECRET_KEY,
    webhookSecret: TEST_WEBHOOK_SECRET,
    automaticTax: false,
    taxBehavior: 'exclusive',
    ...overrides,
  }
}

function makeMockStripe(methods: {
  createSession?: (params: unknown, opts?: unknown) => Promise<unknown>
  retrieveSession?: (id: string) => Promise<unknown>
  createPortal?: (params: unknown) => Promise<unknown>
  retrieveSubscription?: (id: string) => Promise<unknown>
  retrieveDispute?: (id: string) => Promise<unknown>
}) {
  const verifier = new Stripe(TEST_SECRET_KEY)
  return {
    webhooks: verifier.webhooks,
    checkout: {
      sessions: {
        create: methods.createSession ?? (async () => ({ id: 'cs_test_default', url: 'https://checkout.stripe.com/c/pay/cs_test_default' })),
        retrieve: methods.retrieveSession ?? (async () => ({ id: 'cs_test_default', customer: 'cus_123', payment_status: 'paid', status: 'complete' })),
      },
    },
    billingPortal: {
      sessions: {
        create: methods.createPortal ?? (async () => ({ url: 'https://billing.stripe.com/p/session/test_123' })),
      },
    },
    subscriptions: {
      retrieve: methods.retrieveSubscription ?? (async (id: string) => ({
        id,
        status: 'active',
        cancel_at_period_end: false,
        trial_end: null,
        customer: 'cus_123',
      })),
    },
    disputes: {
      retrieve: methods.retrieveDispute ?? (async (id: string) => ({
        id,
        charge: 'ch_123',
        amount: 5900,
        currency: 'cad',
        reason: 'fraudulent',
        status: 'needs_response',
      })),
    },
  } as unknown as Stripe
}

function silentLogger() {
  const entries: { level: 'info' | 'warn' | 'error'; args: unknown[] }[] = []
  return {
    entries,
    info: (...args: unknown[]) => entries.push({ level: 'info', args }),
    warn: (...args: unknown[]) => entries.push({ level: 'warn', args }),
    error: (...args: unknown[]) => entries.push({ level: 'error', args }),
  }
}

describe('src/server/stripe helpers', () => {
  it('parses environment configuration safely', () => {
    const cfg = getStripeConfig({
      STRIPE_SECRET_KEY: '  sk_test_abc  ',
      STRIPE_WEBHOOK_SECRET: ' whsec_xyz ',
      STRIPE_AUTOMATIC_TAX: 'TRUE',
      STRIPE_TAX_BEHAVIOR: 'inclusive',
    })
    assert.equal(cfg.secretKey, 'sk_test_abc')
    assert.equal(cfg.webhookSecret, 'whsec_xyz')
    assert.equal(cfg.automaticTax, true)
    assert.equal(cfg.taxBehavior, 'inclusive')
  })
})

describe('POST /api/checkout', () => {
  const request = (body?: unknown) =>
    new Request(`${ORIGIN}/api/checkout`, {
      method: 'POST',
      headers: { Origin: ORIGIN },
      body: body === undefined ? undefined : JSON.stringify(body),
    })

  it('returns 503 when Stripe is not configured', async () => {
    const res = await handleCheckout(request(), { config: makeConfig({ secretKey: null }), stripe: undefined })
    assert.equal(res.status, 503)
  })

  for (const [plan, cents] of [['basic', 4900], ['premium', 9900]] as const) {
    it(`starts the ${plan} plan month to month, with the setup fee waived`, async () => {
      let params: Stripe.Checkout.SessionCreateParams | undefined
      const stripe = makeMockStripe({
        createSession: async (p) => {
          params = p as Stripe.Checkout.SessionCreateParams
          return { url: 'https://checkout.stripe.com/c/pay/cs_test_x' }
        },
      })
      const res = await handleCheckout(request({ plan }), { stripe, config: makeConfig() })
      assert.equal(res.status, 200)
      assert.equal(params?.mode, 'subscription')
      assert.equal(params?.line_items?.length, 1)
      const price = params?.line_items?.[0].price_data
      assert.equal(price?.unit_amount, cents)
      assert.equal(price?.currency, 'cad')
      assert.equal(price?.recurring?.interval, 'month')
      assert.equal(price?.product_data?.tax_code, TAX_CODE_WEBSITE)
      assert.equal(params?.metadata?.plan, plan)
      assert.equal(params?.subscription_data?.metadata?.minimum_months, undefined)
      assert.equal(params?.subscription_data?.trial_end, undefined)
      assert.equal(params?.subscription_data?.metadata?.setup, 'waived')
      assert.equal(params?.subscription_data?.metadata?.setup_fee, '249')
      assert.equal(params?.subscription_data?.metadata?.setup_months, '6')
      // The condition must be in the text people agree to before paying.
      assert.match(JSON.stringify(params?.custom_text?.terms_of_service_acceptance), /betaweb\.ca\/terms.*\$249.*6 months/)
      assert.equal('payment_method_types' in (params ?? {}), false)
    })
  }

  it('charges setup once, with no early-exit record, when the customer pays for it', async () => {
    let params: Stripe.Checkout.SessionCreateParams | undefined
    const stripe = makeMockStripe({
      createSession: async (p) => {
        params = p as Stripe.Checkout.SessionCreateParams
        return { url: 'https://checkout.stripe.com/c/pay/cs_test_x' }
      },
    })
    await handleCheckout(request({ plan: 'basic', setup: 'paid' }), { stripe, config: makeConfig() })
    const setup = params?.line_items?.[1].price_data
    assert.equal(setup?.unit_amount, 24900)
    assert.equal(setup?.recurring, undefined)
    assert.equal(params?.subscription_data?.metadata?.setup, 'paid')
    assert.equal(params?.subscription_data?.metadata?.setup_fee, undefined)
  })

  it('rejects an unknown setup choice', async () => {
    const res = await handleCheckout(request({ plan: 'basic', setup: 'none' }), { stripe: makeMockStripe({}), config: makeConfig() })
    assert.equal(res.status, 400)
  })

  it('rejects an unknown plan', async () => {
    const res = await handleCheckout(request({ plan: 'free' }), { stripe: makeMockStripe({}), config: makeConfig() })
    assert.equal(res.status, 400)
  })
})

describe('POST /api/webhook', () => {
  function signPayload(payload: Record<string, unknown>, secret = TEST_WEBHOOK_SECRET) {
    const stripe = new Stripe(TEST_SECRET_KEY)
    const rawBody = JSON.stringify(payload)
    const signature = stripe.webhooks.generateTestHeaderString({ payload: rawBody, secret })
    return { rawBody, signature }
  }

  it('returns 503 when webhook secret is not configured', async () => {
    const req = new Request(`${ORIGIN}/api/webhook`, { method: 'POST', body: '{}' })
    const res = await handleWebhook(req, { config: makeConfig({ webhookSecret: null }), stripe: makeMockStripe({}) })
    assert.equal(res.status, 503)
  })

  it('rejects missing or invalid Stripe signatures', async () => {
    const stripe = makeMockStripe({})
    const config = makeConfig()

    const missing = new Request(`${ORIGIN}/api/webhook`, { method: 'POST', body: '{}' })
    assert.equal((await handleWebhook(missing, { stripe, config })).status, 400)

    const invalid = new Request(`${ORIGIN}/api/webhook`, {
      method: 'POST',
      headers: { 'stripe-signature': 't=123,v1=deadbeef' },
      body: '{}',
    })
    assert.equal((await handleWebhook(invalid, { stripe, config })).status, 400)
  })

  it('handles paid checkout.session.completed and skips fulfillment when payment_status is unpaid', async () => {
    const stripe = makeMockStripe({})
    const config = makeConfig()
    const log = silentLogger()

    const unpaid = signPayload({
      id: 'evt_unpaid',
      object: 'event',
      type: 'checkout.session.completed',
      data: {
        object: {
          id: 'cs_test_unpaid',
          mode: 'payment',
          payment_status: 'unpaid',
          status: 'complete',
          amount_total: 5900,
          currency: 'cad',
        },
      },
    })
    const resUnpaid = await handleWebhook(
      new Request(`${ORIGIN}/api/webhook`, {
        method: 'POST',
        headers: { 'stripe-signature': unpaid.signature },
        body: unpaid.rawBody,
      }),
      { stripe, config, log },
    )
    assert.equal(resUnpaid.status, 200)
    assert.equal(log.entries.filter((e) => String(e.args[0]).includes('Checkout payment confirmed')).length, 0)

    const paid = signPayload({
      id: 'evt_paid',
      object: 'event',
      type: 'checkout.session.completed',
      data: {
        object: {
          id: 'cs_test_paid',
          mode: 'subscription',
          payment_status: 'paid',
          status: 'complete',
          amount_total: 35400,
          currency: 'cad',
          customer: 'cus_paid_1',
          subscription: 'sub_paid_1',
        },
      },
    })
    const resPaid = await handleWebhook(
      new Request(`${ORIGIN}/api/webhook`, {
        method: 'POST',
        headers: { 'stripe-signature': paid.signature },
        body: paid.rawBody,
      }),
      { stripe, config, log },
    )
    assert.equal(resPaid.status, 200)
    assert.equal(log.entries.filter((e) => String(e.args[0]).includes('Checkout payment confirmed')).length, 1)
  })

  it('retrieves fresh subscription and dispute objects from Stripe on lifecycle & risk events', async () => {
    const retrievedSubs: string[] = []
    const retrievedDisputes: string[] = []
    const stripe = makeMockStripe({
      retrieveSubscription: async (id) => {
        retrievedSubs.push(id)
        return {
          id,
          status: 'active', // Fresh status differs from stale webhook payload
          cancel_at_period_end: false,
          trial_end: 1800000000,
          customer: 'cus_1',
        }
      },
      retrieveDispute: async (id) => {
        retrievedDisputes.push(id)
        return {
          id,
          charge: 'ch_99',
          amount: 35400,
          currency: 'cad',
          reason: 'product_not_received',
          status: 'needs_response',
        }
      },
    })
    const config = makeConfig()
    const log = silentLogger()

    // Stale snapshot says status='canceled', but fresh retrieve returns status='active'
    const subEvt = signPayload({
      id: 'evt_sub_1',
      object: 'event',
      type: 'customer.subscription.updated',
      data: { object: { id: 'sub_1', status: 'canceled', customer: 'cus_1' } },
    })
    const resSub = await handleWebhook(
      new Request(`${ORIGIN}/api/webhook`, {
        method: 'POST',
        headers: { 'stripe-signature': subEvt.signature },
        body: subEvt.rawBody,
      }),
      { stripe, config, log },
    )
    assert.equal(resSub.status, 200)
    assert.deepEqual(retrievedSubs, ['sub_1'])

    // Dispute risk event fetches fresh dispute and logs error
    const dispEvt = signPayload({
      id: 'evt_disp_1',
      object: 'event',
      type: 'charge.dispute.created',
      data: { object: { id: 'dp_1', charge: 'ch_99' } },
    })
    const resDisp = await handleWebhook(
      new Request(`${ORIGIN}/api/webhook`, {
        method: 'POST',
        headers: { 'stripe-signature': dispEvt.signature },
        body: dispEvt.rawBody,
      }),
      { stripe, config, log },
    )
    assert.equal(resDisp.status, 200)
    assert.deepEqual(retrievedDisputes, ['dp_1'])
    assert.equal(log.entries.some((e) => e.level === 'error' && String(e.args[0]).includes('[stripe:risk]')), true)
  })
})
