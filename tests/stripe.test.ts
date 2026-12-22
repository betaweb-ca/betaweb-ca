import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import Stripe from 'stripe'
import { handleCheckout } from '../api/checkout.ts'
import { handlePortal } from '../api/portal.ts'
import { handleWebhook } from '../api/webhook.ts'
import {
  TAX_CODE_CONSULTING,
  TAX_CODE_WEBSITE,
  addMonths,
  getStripeConfig,
  pickTaxCodeForPayment,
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
    websitePlanPriceId: null,
    portalConfigurationId: null,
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
  it('clamps addMonths cleanly across month-end dates', () => {
    const aug31 = new Date(2026, 7, 31, 12, 0, 0)
    const feb = addMonths(aug31, 6)
    assert.equal(feb.getFullYear(), 2027)
    assert.equal(feb.getMonth(), 1)
    assert.equal(feb.getDate(), 28)
  })

  it('maps tax codes accurately for website vs consulting payments', () => {
    assert.equal(pickTaxCodeForPayment('Online store deposit'), TAX_CODE_WEBSITE)
    assert.equal(pickTaxCodeForPayment('Website redesign'), TAX_CODE_WEBSITE)
    assert.equal(pickTaxCodeForPayment('Custom API integration milestone'), TAX_CODE_CONSULTING)
  })

  it('parses environment configuration safely', () => {
    const cfg = getStripeConfig({
      STRIPE_SECRET_KEY: '  sk_test_abc  ',
      STRIPE_WEBHOOK_SECRET: ' whsec_xyz ',
      STRIPE_AUTOMATIC_TAX: 'TRUE',
      STRIPE_TAX_BEHAVIOR: 'inclusive',
      STRIPE_WEBSITE_PLAN_PRICE_ID: 'price_123',
      STRIPE_PORTAL_CONFIGURATION_ID: 'bpc_123',
    })
    assert.equal(cfg.secretKey, 'sk_test_abc')
    assert.equal(cfg.webhookSecret, 'whsec_xyz')
    assert.equal(cfg.automaticTax, true)
    assert.equal(cfg.taxBehavior, 'inclusive')
    assert.equal(cfg.websitePlanPriceId, 'price_123')
    assert.equal(cfg.portalConfigurationId, 'bpc_123')
  })
})

describe('POST /api/checkout', () => {
  it('returns 503 when Stripe is not configured', async () => {
    const req = new Request(`${ORIGIN}/api/checkout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: ORIGIN },
      body: JSON.stringify({ kind: 'plan' }),
    })
    const res = await handleCheckout(req, { config: makeConfig({ secretKey: null }), stripe: undefined })
    assert.equal(res.status, 503)
    assert.deepEqual(await res.json(), { error: 'not_configured' })
  })

  it('rejects invalid payment amounts and handles malformed JSON safely', async () => {
    const stripe = makeMockStripe({})
    const config = makeConfig()

    for (const amount of [0, 0.5, -10, 50_001, 'abc', null]) {
      const req = new Request(`${ORIGIN}/api/checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Origin: ORIGIN },
        body: JSON.stringify({ kind: 'payment', amount }),
      })
      const res = await handleCheckout(req, { stripe, config })
      assert.equal(res.status, 400)
      assert.deepEqual(await res.json(), { error: 'invalid_amount' })
    }

    // Non-object JSON falls back safely to plan session instead of throwing.
    let capturedParams: Stripe.Checkout.SessionCreateParams | undefined
    const mock = makeMockStripe({
      createSession: async (params) => {
        capturedParams = params as Stripe.Checkout.SessionCreateParams
        return { id: 'cs_test_plan', url: 'https://checkout.stripe.com/c/pay/cs_test_plan' }
      },
    })
    const primitiveReq = new Request(`${ORIGIN}/api/checkout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: ORIGIN },
      body: 'null',
    })
    const res = await handleCheckout(primitiveReq, { stripe: mock, config })
    assert.equal(res.status, 200)
    assert.equal(capturedParams?.mode, 'subscription')
  })

  it('creates a Website Plan subscription session with tax config, integration_identifier, and idempotency key', async () => {
    const calls: { params: Stripe.Checkout.SessionCreateParams; opts?: Stripe.RequestOptions }[] = []
    const stripe = makeMockStripe({
      createSession: async (params, opts) => {
        calls.push({ params: params as Stripe.Checkout.SessionCreateParams, opts: opts as Stripe.RequestOptions })
        return { id: 'cs_test_plan_1', url: 'https://checkout.stripe.com/c/pay/cs_test_plan_1' }
      },
    })
    const config = makeConfig({ automaticTax: true, taxBehavior: 'exclusive' })

    const makeReq = () =>
      new Request(`${ORIGIN}/api/checkout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Origin: ORIGIN,
          'Idempotency-Key': 'idem-plan-123',
        },
        body: JSON.stringify({ kind: 'plan', returnTo: 'home' }),
      })

    // Simulate initial attempt + retry with identical Idempotency-Key
    const res1 = await handleCheckout(makeReq(), { stripe, config })
    const res2 = await handleCheckout(makeReq(), { stripe, config })
    assert.equal(res1.status, 200)
    assert.equal(res2.status, 200)
    assert.equal(calls.length, 2)

    const first = calls[0]
    const second = calls[1]
    assert.equal(first.opts?.idempotencyKey, 'idem-plan-123')
    assert.equal(first.params.mode, 'subscription')
    assert.equal(first.params.submit_type, 'subscribe')
    assert.equal(first.params.automatic_tax?.enabled, true)
    assert.equal(first.params.tax_id_collection?.enabled, true)
    assert.equal(first.params.integration_identifier, 'betaweb-plan-home-k7m2p9x4')
    assert.match(String(first.params.success_url), /\?checkout=success&session_id=\{CHECKOUT_SESSION_ID\}$/)
    assert.equal(Array.isArray(first.params.line_items), true)
    assert.equal(first.params.line_items?.length, 2)

    // Verify no payment_method_types hardcoding (dynamic payment methods)
    assert.equal('payment_method_types' in first.params, false)

    // Verify both line items carry tax_behavior & canonical website tax code
    const li0 = (first.params.line_items?.[0] as Stripe.Checkout.SessionCreateParams.LineItem).price_data
    const li1 = (first.params.line_items?.[1] as Stripe.Checkout.SessionCreateParams.LineItem).price_data
    assert.equal(li0?.tax_behavior, 'exclusive')
    assert.equal(li0?.product_data?.tax_code, TAX_CODE_WEBSITE)
    assert.equal(li1?.tax_behavior, 'exclusive')
    assert.equal(li1?.product_data?.tax_code, TAX_CODE_WEBSITE)

    // Retried calls pass identical payload shape (ignoring time-tick difference only if seconds crossed)
    assert.deepEqual(second.params.metadata, first.params.metadata)
  })

  it('uses STRIPE_WEBSITE_PLAN_PRICE_ID when configured', async () => {
    let capturedParams: Stripe.Checkout.SessionCreateParams | undefined
    const stripe = makeMockStripe({
      createSession: async (params) => {
        capturedParams = params as Stripe.Checkout.SessionCreateParams
        return { id: 'cs_test_catalog', url: 'https://checkout.stripe.com/c/pay/cs_test_catalog' }
      },
    })
    const config = makeConfig({ websitePlanPriceId: 'price_website_59_cad' })

    const req = new Request(`${ORIGIN}/api/checkout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: ORIGIN },
      body: JSON.stringify({ kind: 'plan', returnTo: 'clients' }),
    })
    const res = await handleCheckout(req, { stripe, config })
    assert.equal(res.status, 200)
    assert.equal(capturedParams?.line_items?.length, 1)
    assert.deepEqual(capturedParams?.line_items?.[0], { price: 'price_website_59_cad', quantity: 1 })
    assert.equal(capturedParams?.success_url, `${ORIGIN}/clients?status=success&session_id={CHECKOUT_SESSION_ID}`)
  })

  it('creates a one-time client payment session with invoice_creation, tax codes, and metadata', async () => {
    let capturedParams: Stripe.Checkout.SessionCreateParams | undefined
    const stripe = makeMockStripe({
      createSession: async (params) => {
        capturedParams = params as Stripe.Checkout.SessionCreateParams
        return { id: 'cs_test_pay_1', url: 'https://checkout.stripe.com/c/pay/cs_test_pay_1' }
      },
    })
    const config = makeConfig({ automaticTax: true, taxBehavior: 'inclusive' })

    const req = new Request(`${ORIGIN}/api/checkout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: ORIGIN },
      body: JSON.stringify({
        kind: 'payment',
        amount: 1200,
        description: 'Custom API integration deposit',
        reference: 'INV-0042',
      }),
    })
    const res = await handleCheckout(req, { stripe, config })
    assert.equal(res.status, 200)
    assert.equal(capturedParams?.mode, 'payment')
    assert.equal(capturedParams?.automatic_tax?.enabled, true)
    assert.equal(capturedParams?.tax_id_collection?.enabled, true)
    assert.equal(capturedParams?.customer_creation, 'always')
    assert.equal(capturedParams?.invoice_creation?.enabled, true)
    assert.equal(capturedParams?.metadata?.reference, 'INV-0042')
    const item = (capturedParams?.line_items?.[0] as Stripe.Checkout.SessionCreateParams.LineItem).price_data
    assert.equal(item?.unit_amount, 120000)
    assert.equal(item?.tax_behavior, 'inclusive')
    assert.equal(item?.product_data?.tax_code, TAX_CODE_CONSULTING)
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

describe('POST /api/portal', () => {
  it('rejects invalid session IDs and unpaid sessions, and opens portal for verified sessions', async () => {
    const config = makeConfig({ portalConfigurationId: 'bpc_default' })

    const badReq = new Request(`${ORIGIN}/api/portal`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: ORIGIN },
      body: JSON.stringify({ sessionId: 'cus_123' }),
    })
    assert.equal((await handlePortal(badReq, { config, stripe: makeMockStripe({}) })).status, 400)

    const unpaidStripe = makeMockStripe({
      retrieveSession: async () => ({ id: 'cs_test_abcdefghij', customer: 'cus_123', payment_status: 'unpaid', status: 'open' }),
    })
    const unpaidReq = new Request(`${ORIGIN}/api/portal`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: ORIGIN },
      body: JSON.stringify({ sessionId: 'cs_test_abcdefghij' }),
    })
    assert.equal((await handlePortal(unpaidReq, { config, stripe: unpaidStripe })).status, 403)

    let portalParams: Record<string, unknown> | undefined
    const paidStripe = makeMockStripe({
      retrieveSession: async () => ({ id: 'cs_test_abcdefghij', customer: 'cus_123', payment_status: 'paid', status: 'complete' }),
      createPortal: async (params) => {
        portalParams = params as Record<string, unknown>
        return { url: 'https://billing.stripe.com/p/session/live_abc' }
      },
    })
    const paidReq = new Request(`${ORIGIN}/api/portal`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: ORIGIN },
      body: JSON.stringify({ sessionId: 'cs_test_abcdefghij' }),
    })
    const res = await handlePortal(paidReq, { config, stripe: paidStripe })
    assert.equal(res.status, 200)
    assert.deepEqual(await res.json(), { url: 'https://billing.stripe.com/p/session/live_abc' })
    assert.equal(portalParams?.customer, 'cus_123')
    assert.equal(portalParams?.configuration, 'bpc_default')
    assert.equal(portalParams?.return_url, `${ORIGIN}/clients`)
  })
})
