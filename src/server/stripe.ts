import Stripe from 'stripe'

/** Stripe product tax code for "Website Design" (checked against the Tax Codes API). */
export const TAX_CODE_WEBSITE = 'txcd_10701200'

export type TaxBehavior = 'exclusive' | 'inclusive'

export type StripeServerConfig = {
  secretKey: string | null
  webhookSecret: string | null
  automaticTax: boolean
  taxBehavior: TaxBehavior
  websitePlanPriceId: string | null
}

export function getStripeConfig(env: NodeJS.ProcessEnv = process.env): StripeServerConfig {
  const taxBehaviorRaw = env.STRIPE_TAX_BEHAVIOR?.trim().toLowerCase()
  const taxBehavior: TaxBehavior = taxBehaviorRaw === 'inclusive' ? 'inclusive' : 'exclusive'

  return {
    secretKey: env.STRIPE_SECRET_KEY?.trim() || null,
    webhookSecret: env.STRIPE_WEBHOOK_SECRET?.trim() || null,
    automaticTax: env.STRIPE_AUTOMATIC_TAX?.trim().toLowerCase() === 'true',
    taxBehavior,
    websitePlanPriceId: env.STRIPE_WEBSITE_PLAN_PRICE_ID?.trim() || null,
  }
}

let cachedStripe: { key: string; client: Stripe } | null = null

/** Returns a reused Stripe client bound to the current STRIPE_SECRET_KEY, or null if unconfigured. */
export function getStripeClient(env: NodeJS.ProcessEnv = process.env): Stripe | null {
  const key = getStripeConfig(env).secretKey
  if (!key) return null
  if (cachedStripe && cachedStripe.key === key) return cachedStripe.client
  const client = new Stripe(key)
  cachedStripe = { key, client }
  return client
}

export function getSiteOrigin(request: Request): string {
  const header = request.headers.get('origin')
  if (header && /^https?:\/\/[^/]+$/.test(header)) return header
  return new URL(request.url).origin
}
