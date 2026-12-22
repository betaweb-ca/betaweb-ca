import type Stripe from 'stripe'
import { TAX_CODE_WEBSITE, getSiteOrigin, getStripeClient, getStripeConfig, type StripeServerConfig } from '../src/server/stripe.js'

/**
 * POST /api/checkout — starts the Website Plan: $59 CAD a month from the day of sign-up,
 * with a 6-month minimum set out in /terms. Card details are entered on Stripe's hosted page.
 *
 * Custom work is not paid through this site: send a Stripe Invoice or Payment Link.
 * Keep the amount in sync with src/lib/site.ts.
 */
const MONTHLY_CENTS = 5900
const MINIMUM_MONTHS = 6

function planParams(config: StripeServerConfig, origin: string): Stripe.Checkout.SessionCreateParams {
  const metadata = { plan: 'website-59', minimum_months: String(MINIMUM_MONTHS) }
  return {
    mode: 'subscription',
    ui_mode: 'hosted_page',
    submit_type: 'subscribe',
    integration_identifier: 'betaweb-plan-home-k7m2p9x4',
    line_items: [
      config.websitePlanPriceId
        ? { price: config.websitePlanPriceId, quantity: 1 }
        : {
            quantity: 1,
            price_data: {
              currency: 'cad',
              unit_amount: MONTHLY_CENTS,
              recurring: { interval: 'month' },
              tax_behavior: config.taxBehavior,
              product_data: {
                name: 'Betaweb Website Plan',
                description: 'Custom design, hosting, domain, security and ongoing changes. 6-month minimum.',
                tax_code: TAX_CODE_WEBSITE,
              },
            },
          },
    ],
    custom_text: {
      submit: {
        message: `${MINIMUM_MONTHS}-month minimum, then cancel anytime. By subscribing you agree to the [plan terms](https://betaweb.ca/terms).`,
      },
    },
    automatic_tax: { enabled: config.automaticTax },
    tax_id_collection: { enabled: true },
    billing_address_collection: 'auto',
    subscription_data: { description: 'Betaweb Website Plan ($59/month CAD)', metadata },
    metadata,
    custom_fields: [{ key: 'business_name', label: { type: 'custom', custom: 'Business name' }, type: 'text' }],
    phone_number_collection: { enabled: true },
    allow_promotion_codes: true,
    success_url: `${origin}/?checkout=success`,
    cancel_url: `${origin}/?checkout=cancelled`,
  }
}

export async function handleCheckout(
  request: Request,
  options?: { stripe?: Stripe; config?: StripeServerConfig },
): Promise<Response> {
  const config = options?.config ?? getStripeConfig()
  const stripe = options?.stripe ?? getStripeClient()
  if (!stripe) return Response.json({ error: 'not_configured' }, { status: 503 })

  try {
    const session = await stripe.checkout.sessions.create(planParams(config, getSiteOrigin(request)))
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
