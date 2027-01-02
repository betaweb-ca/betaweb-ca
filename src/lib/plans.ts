// Single source of truth for plan prices and contents. The website, the Stripe checkout
// (api/checkout.ts) and the generated search files all read from here.
// Keep this file free of browser and Vite code: the server imports it too.
export type PlanId = 'basic' | 'premium'

export type Plan = {
  id: PlanId
  name: string
  monthly: number
  pages: number
  summary: string
  features: string[]
}

export const PLANS: Record<PlanId, Plan> = {
  basic: {
    id: 'basic',
    name: 'Basic',
    monthly: 49,
    pages: 3,
    summary: 'A professional website that helps customers find you and get in touch.',
    features: [
      'Up to 3 pages',
      'Custom design, built for phones first',
      'Hosting and SSL security',
      'Domain name, registered and renewed',
      'Minor changes included',
      'Basic SEO setup',
      'Contact form with instant alerts',
      'Real human support on WhatsApp',
    ],
  },
  premium: {
    id: 'premium',
    name: 'Premium',
    monthly: 99,
    pages: 5,
    summary: 'More room, email at your own domain, and a site prepared for Google and AI search.',
    features: [
      'Up to 5 pages',
      'Custom mailbox, like info@yourbusiness.ca',
      'Prepared for ChatGPT and other AI tools',
      'AI-readable business summary (llms.txt)',
      'Business details marked up for search engines',
      'Sitemap submitted to Google Search Console',
      'Titles and descriptions written for every page',
      'Tap-to-call, map and WhatsApp buttons',
      'Link previews for social media and messages',
      'Spam protection on your contact form',
    ],
  },
}

export const PLAN_LIST: Plan[] = [PLANS.basic, PLANS.premium]
export const FROM_PRICE = PLANS.basic.monthly

/**
 * One-time setup fee in dollars. Clients choose at checkout: pay it, or have it waived by staying SETUP_MONTHS.
 * Keep both choices on offer, because the crossed-out price must be one people can really pay.
 */
export const SETUP_FEE = 249
export const SETUP_MONTHS = 6
export type SetupChoice = 'waived' | 'paid'

export function isSetupChoice(value: unknown): value is SetupChoice {
  return value === 'waived' || value === 'paid'
}

export function isPlanId(value: unknown): value is PlanId {
  return value === 'basic' || value === 'premium'
}

/** Recorded on every subscription. Change it together with the date in src/pages/Terms.tsx. */
export const TERMS_VERSION = '2027-01-02'
