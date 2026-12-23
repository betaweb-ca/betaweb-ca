import type Stripe from 'stripe'
import { MINIMUM_MONTHS, PLAN_ID, TERMS_VERSION } from '../src/server/minimum-term.js'
import { TAX_CODE_WEBSITE, getSiteOrigin, getStripeClient, getStripeConfig, type StripeServerConfig } from '../src/server/stripe.js'

/**
 * POST /api/checkout — starts the Website Plan: $59 CAD a month from the day of sign-up,
 * with a 6-month minimum set out in /terms. Card details are entered on Stripe's hosted page.
 *
 * Custom work is not paid through this site: send a Stripe Invoice or Payment Link.
 * Keep the amount in sync with src/lib/site.ts.
 */
const MONTHLY_CENTS = 5900
const MINIMUM_TOTAL = (MONTHLY_CENTS * MINIMUM_MONTHS) / 100
const TERMS_LINK = '[Website Plan Terms](https://betaweb.ca/terms)'

function planParams(config: StripeServerConfig, origin: string, checkbox: boolean): Stripe.Checkout.SessionCreateParams {
  const metadata = { plan: PLAN_ID, minimum_months: String(MINIMUM_MONTHS), terms_version: TERMS_VERSION }
  return {
    mode: 'subscription',
    ui_mode: 'hosted_page',
    submit_type: 'subscribe',
    integration_identifier: 'betaweb-plan-home-k7m2p9x4',
    // Match betaweb.ca: paper background, ink pill buttons. Stripe has no Geist, and Inter is the closest.
    branding_settings: {
      display_name: 'Betaweb',
      background_color: '#f2f0eb',
      button_color: '#0e0e0c',
      border_style: 'pill',
      font_family: 'inter',
      icon: { type: 'url', url: 'https://betaweb.ca/icon.png' },
    },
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
    ...(checkbox ? { consent_collection: { terms_of_service: 'required' as const } } : {}),
    custom_text: {
      submit: {
        message: `**${MINIMUM_MONTHS}-month minimum term** ($${MINIMUM_TOTAL} CAD in total, plus tax), billed monthly. After that it renews monthly until you cancel.${
          checkbox ? '' : ` By subscribing you agree to the ${TERMS_LINK} and confirm you are buying for a business.`
        }`,
      },
      ...(checkbox
        ? {
            terms_of_service_acceptance: {
              message: `I agree to the ${TERMS_LINK}, including the ${MINIMUM_MONTHS}-month minimum term, and I am buying for a business.`,
            },
          }
        : {}),
    },
    automatic_tax: { enabled: config.automaticTax },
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
    const origin = getSiteOrigin(request)
    const session = await stripe.checkout.sessions.create(planParams(config, origin, true)).catch((error: unknown) => {
      // Stripe only allows the checkbox once a terms URL is saved under Public details.
      if (!(error instanceof Error) || !error.message.includes('Terms of service URL')) throw error
      console.warn('[checkout] No terms URL in Stripe Public details: showing the terms without a checkbox')
      return stripe.checkout.sessions.create(planParams(config, origin, false))
    })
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
