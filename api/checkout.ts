import type Stripe from 'stripe'
import {
  TAX_CODE_WEBSITE,
  addMonths,
  cleanText,
  getSiteOrigin,
  getStripeClient,
  getStripeConfig,
  pickTaxCodeForPayment,
  type StripeServerConfig,
} from '../src/server/stripe.ts'

/**
 * POST /api/checkout — creates a hosted Stripe Checkout Session. Card details are
 * entered on Stripe's hosted page and never reach this server.
 *
 * Body (JSON):
 *   { kind: 'plan', returnTo?: 'home' | 'clients' }
 *     Website Plan: 6 × $59 = $354 CAD today (prepaid), then $59/month from month 7,
 *     month-to-month. The monthly subscription starts with a trial that ends when the
 *     prepaid period runs out, so the first recurring charge lands on time.
 *
 *   { kind: 'payment', amount: number, description?: string, reference?: string }
 *     One-time payment in CAD for a project, deposit, or invoice ($1 – $50,000).
 *     Stripe automatically generates and emails an invoice + receipt to the client.
 *
 * Runs as a Vercel Function (and locally via vite-plugin-api-dev.ts).
 * Requires STRIPE_SECRET_KEY in the environment. Keep plan numbers in sync with src/lib/site.ts.
 */
const MONTHLY_CENTS = 5900
const PREPAID_MONTHS = 6
const CURRENCY = 'cad'
const MIN_PAYMENT_CENTS = 100
const MAX_PAYMENT_CENTS = 5_000_000

// Integration identifiers per Stripe API 2026-03-25.dahlia+ (8-letter random suffixes)
const INTEGRATION_ID_PLAN_HOME = 'betaweb-plan-home-k7m2p9x4'
const INTEGRATION_ID_PLAN_CLIENTS = 'betaweb-plan-clnt-r5t8w3n6'
const INTEGRATION_ID_CLIENT_PAY = 'betaweb-client-pay-h4c9v2b7'

type Body = {
  kind?: unknown
  returnTo?: unknown
  amount?: unknown
  description?: unknown
  reference?: unknown
}

const businessNameField = (optional: boolean): Stripe.Checkout.SessionCreateParams.CustomField => ({
  key: 'business_name',
  label: { type: 'custom', custom: 'Business name' },
  type: 'text',
  optional,
})

function planSessionParams(config: StripeServerConfig, origin: string, toClients: boolean): Stripe.Checkout.SessionCreateParams {
  const prepaidUntil = addMonths(new Date(), PREPAID_MONTHS)
  const baseReturn = toClients ? `${origin}/clients?status` : `${origin}/?checkout`

  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = config.websitePlanPriceId
    ? [{ price: config.websitePlanPriceId, quantity: 1 }]
    : [
        {
          quantity: 1,
          price_data: {
            currency: CURRENCY,
            unit_amount: MONTHLY_CENTS * PREPAID_MONTHS,
            tax_behavior: config.taxBehavior,
            product_data: {
              name: 'Betaweb Website Plan: first 6 months, prepaid',
              description:
                '6 × $59. Custom design, build, hosting, domain, security and ongoing changes. No hidden charges.',
              tax_code: TAX_CODE_WEBSITE,
            },
          },
        },
        {
          quantity: 1,
          price_data: {
            currency: CURRENCY,
            unit_amount: MONTHLY_CENTS,
            recurring: { interval: 'month' },
            tax_behavior: config.taxBehavior,
            product_data: {
              name: 'Betaweb Website Plan: monthly',
              description: 'Starts after your 6 prepaid months. Month-to-month, cancel anytime.',
              tax_code: TAX_CODE_WEBSITE,
            },
          },
        },
      ]

  return {
    mode: 'subscription',
    ui_mode: 'hosted_page',
    submit_type: 'subscribe',
    integration_identifier: toClients ? INTEGRATION_ID_PLAN_CLIENTS : INTEGRATION_ID_PLAN_HOME,
    line_items: lineItems,
    automatic_tax: { enabled: config.automaticTax },
    tax_id_collection: { enabled: true },
    billing_address_collection: 'auto',
    subscription_data: {
      trial_end: Math.floor(prepaidUntil.getTime() / 1000),
      description: 'Betaweb Website Plan ($59/month CAD)',
      metadata: {
        flow: 'website_plan',
        plan: 'website-59',
        prepaid_months: String(PREPAID_MONTHS),
        source: toClients ? 'clients' : 'home',
      },
    },
    metadata: {
      flow: 'website_plan',
      plan: 'website-59',
      prepaid_months: String(PREPAID_MONTHS),
      source: toClients ? 'clients' : 'home',
    },
    custom_fields: [businessNameField(false)],
    phone_number_collection: { enabled: true },
    allow_promotion_codes: true,
    success_url: `${baseReturn}=success&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${baseReturn}=cancelled`,
  }
}

function paymentSessionParams(
  config: StripeServerConfig,
  origin: string,
  cents: number,
  description: string,
  reference: string,
): Stripe.Checkout.SessionCreateParams {
  const title = description || 'Betaweb services'
  const metadata: Record<string, string> = {
    flow: 'client_payment',
    source: 'clients',
  }
  if (reference) metadata.reference = reference

  return {
    mode: 'payment',
    ui_mode: 'hosted_page',
    submit_type: 'pay',
    integration_identifier: INTEGRATION_ID_CLIENT_PAY,
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: CURRENCY,
          unit_amount: cents,
          tax_behavior: config.taxBehavior,
          product_data: {
            name: title,
            tax_code: pickTaxCodeForPayment(description),
            ...(reference ? { description: `Reference: ${reference}` } : {}),
          },
        },
      },
    ],
    customer_creation: 'always',
    automatic_tax: { enabled: config.automaticTax },
    tax_id_collection: { enabled: true },
    billing_address_collection: 'auto',
    invoice_creation: {
      enabled: true,
      invoice_data: {
        description: reference ? `${title} (${reference})` : title,
        metadata,
        footer: 'Thank you for working with Betaweb.',
      },
    },
    payment_intent_data: {
      description: `Betaweb: ${title}${reference ? ` (${reference})` : ''}`,
      metadata,
    },
    metadata,
    custom_fields: [businessNameField(true)],
    phone_number_collection: { enabled: true },
    success_url: `${origin}/clients?status=success&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/clients?status=cancelled`,
  }
}

export async function handleCheckout(
  request: Request,
  options?: { stripe?: Stripe; config?: StripeServerConfig },
): Promise<Response> {
  const config = options?.config ?? getStripeConfig()
  const stripe = options?.stripe ?? getStripeClient()
  if (!stripe) {
    return Response.json({ error: 'not_configured' }, { status: 503 })
  }

  const raw = await request.json().catch(() => null)
  const body = (typeof raw === 'object' && raw !== null ? raw : {}) as Body
  const origin = getSiteOrigin(request)
  const idempotencyKey = request.headers.get('idempotency-key')?.trim() || undefined
  const reqOptions: Stripe.RequestOptions | undefined = idempotencyKey ? { idempotencyKey } : undefined

  try {
    let session: Stripe.Checkout.Session
    if (body.kind === 'payment') {
      const cents = Math.round(Number(body.amount) * 100)
      if (!Number.isFinite(cents) || cents < MIN_PAYMENT_CENTS || cents > MAX_PAYMENT_CENTS) {
        return Response.json({ error: 'invalid_amount' }, { status: 400 })
      }
      session = await stripe.checkout.sessions.create(
        paymentSessionParams(config, origin, cents, cleanText(body.description, 120), cleanText(body.reference, 60)),
        reqOptions,
      )
    } else {
      session = await stripe.checkout.sessions.create(
        planSessionParams(config, origin, body.returnTo === 'clients'),
        reqOptions,
      )
    }

    if (!session.url) throw new Error('Stripe returned a session without a URL')
    return Response.json({ url: session.url })
  } catch (error) {
    console.error('[checkout] Failed to create Stripe session', error)
    return Response.json({ error: 'checkout_failed' }, { status: 500 })
  }
}

export async function POST(request: Request): Promise<Response> {
  return handleCheckout(request)
}
