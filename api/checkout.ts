import type Stripe from 'stripe'
import { PLANS, SETUP_FEE, SETUP_MONTHS, TERMS_VERSION, isPlanId, isSetupChoice, type Plan, type SetupChoice } from '../src/lib/plans.js'
import { TAX_CODE_WEBSITE, getSiteOrigin, getStripeClient, getStripeConfig, type StripeServerConfig } from '../src/server/stripe.js'

/**
 * POST /api/checkout with {"plan": "basic" | "premium", "setup": "waived" | "paid"} starts a monthly
 * subscription from the day of sign-up. "paid" adds the one-time setup fee. "waived" (the default) records
 * on the subscription that the fee is due if the plan ends early; api/webhook.ts acts on that. Card details are entered on Stripe's hosted page.
 *
 * Custom work is not paid through this site: send a Stripe Invoice or Payment Link.
 * Prices come from src/lib/plans.ts.
 */
const TERMS_LINK = '[Website Plan Terms](https://betaweb.ca/terms)'

function planParams(plan: Plan, setup: SetupChoice, config: StripeServerConfig, origin: string, checkbox: boolean): Stripe.Checkout.SessionCreateParams {
  const waived = setup === 'waived'
  const metadata = {
    plan: plan.id,
    terms_version: TERMS_VERSION,
    setup,
    ...(waived ? { setup_fee: String(SETUP_FEE), setup_months: String(SETUP_MONTHS) } : {}),
  }
  const monthly = `$${plan.monthly} CAD plus tax each month until you cancel.`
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
      {
        quantity: 1,
        price_data: {
          currency: 'cad',
          unit_amount: plan.monthly * 100,
          recurring: { interval: 'month' },
          tax_behavior: config.taxBehavior,
          product_data: {
            name: `Betaweb ${plan.name} Website Plan`,
            description: `Website of up to ${plan.pages} pages with hosting, domain${plan.id === 'premium' ? ', custom mailbox' : ''} and minor changes. Month to month.`,
            tax_code: TAX_CODE_WEBSITE,
          },
        },
      },
      ...(waived
        ? []
        : [
            {
              quantity: 1,
              price_data: {
                currency: 'cad',
                unit_amount: SETUP_FEE * 100,
                tax_behavior: config.taxBehavior,
                product_data: {
                  name: 'Website setup',
                  description: 'Design, build and the first year of your domain. Paid once.',
                  tax_code: TAX_CODE_WEBSITE,
                },
              },
            },
          ]),
    ],
    ...(checkbox ? { consent_collection: { terms_of_service: 'required' as const } } : {}),
    custom_text: {
      submit: {
        message: `${
          waived
            ? `**Your $${SETUP_FEE} setup fee is waived.** Billed ${monthly} Free setup is for clients who stay ${SETUP_MONTHS} months. If you leave sooner, the $${SETUP_FEE} fee plus tax is due.`
            : `**Month to month.** $${SETUP_FEE} setup today, then ${monthly}`
        }${
          checkbox ? '' : ` By subscribing you agree to the ${TERMS_LINK} and confirm you are buying for a business.`
        }`,
      },
      ...(checkbox
        ? {
            terms_of_service_acceptance: {
              message: `I agree to the ${TERMS_LINK}${waived ? `, including the $${SETUP_FEE} setup fee if I leave within ${SETUP_MONTHS} months,` : ''} and I am buying for a business.`,
            },
          }
        : {}),
    },
    automatic_tax: { enabled: config.automaticTax },
    billing_address_collection: 'auto',
    subscription_data: { description: `Betaweb ${plan.name} Website Plan ($${plan.monthly}/month CAD)`, metadata },
    metadata,
    custom_fields: [{ key: 'business_name', label: { type: 'custom', custom: 'Business name' }, type: 'text' }],
    phone_number_collection: { enabled: true },
    allow_promotion_codes: true,
    success_url: `${origin}/?checkout=success`,
    cancel_url: `${origin}/join/${plan.id}?checkout=cancelled`,
  }
}

export async function handleCheckout(
  request: Request,
  options?: { stripe?: Stripe; config?: StripeServerConfig },
): Promise<Response> {
  const config = options?.config ?? getStripeConfig()
  const stripe = options?.stripe ?? getStripeClient()
  if (!stripe) return Response.json({ error: 'not_configured' }, { status: 503 })

  const body = (await request.json().catch(() => null)) as { plan?: unknown; setup?: unknown } | null
  const planId = body?.plan ?? 'basic'
  if (!isPlanId(planId)) return Response.json({ error: 'unknown_plan' }, { status: 400 })
  const setup = body?.setup ?? 'waived'
  if (!isSetupChoice(setup)) return Response.json({ error: 'unknown_setup' }, { status: 400 })
  const plan = PLANS[planId]

  try {
    const origin = getSiteOrigin(request)
    const session = await stripe.checkout.sessions.create(planParams(plan, setup, config, origin, true)).catch((error: unknown) => {
      // Stripe only allows the checkbox once a terms URL is saved under Public details.
      if (!(error instanceof Error) || !error.message.includes('Terms of service URL')) throw error
      console.warn('[checkout] No terms URL in Stripe Public details: showing the terms without a checkbox')
      return stripe.checkout.sessions.create(planParams(plan, setup, config, origin, false))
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
