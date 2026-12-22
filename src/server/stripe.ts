import Stripe from 'stripe'

/**
 * Canonical Stripe Product Tax Codes (verified via Stripe Tax Codes API).
 * - txcd_10701200: Website Design ("A service to design a website or webpage.")
 * - txcd_20060048: Consulting Services ("The provision of expertise or strategic advice...")
 */
export const TAX_CODE_WEBSITE = 'txcd_10701200'
export const TAX_CODE_CONSULTING = 'txcd_20060048'

export type TaxBehavior = 'exclusive' | 'inclusive'

export type StripeServerConfig = {
  secretKey: string | null
  webhookSecret: string | null
  automaticTax: boolean
  taxBehavior: TaxBehavior
  websitePlanPriceId: string | null
  portalConfigurationId: string | null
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
    portalConfigurationId: env.STRIPE_PORTAL_CONFIGURATION_ID?.trim() || null,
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

/** Clamps month addition to the last day of the target month (e.g. Aug 31 + 6 months -> Feb 28/29). */
export function addMonths(date: Date, months: number): Date {
  const targetMonth = date.getMonth() + months
  const result = new Date(date.getTime())
  result.setDate(1)
  result.setMonth(targetMonth)
  const lastDay = new Date(result.getFullYear(), result.getMonth() + 1, 0).getDate()
  result.setDate(Math.min(date.getDate(), lastDay))
  return result
}

export function getSiteOrigin(request: Request): string {
  const header = request.headers.get('origin')
  if (header && /^https?:\/\/[^/]+$/.test(header)) return header
  return new URL(request.url).origin
}

export function cleanText(value: unknown, max: number): string {
  return typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, max) : ''
}

export function pickTaxCodeForPayment(description: string): string {
  return /\b(web|website|site|landing|store|storefront|shopify|redesign)\b/i.test(description)
    ? TAX_CODE_WEBSITE
    : TAX_CODE_CONSULTING
}
