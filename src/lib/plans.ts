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
      'Your domain name',
      'Hosting and security',
      'Small changes when you need them',
      'Contact form that alerts you right away',
      'Basic Google setup',
      'A real person on WhatsApp',
    ],
  },
  premium: {
    id: 'premium',
    name: 'Premium',
    monthly: 99,
    pages: 5,
    summary: 'More pages, your own email address and a fuller setup for Google and AI search.',
    features: [
      'Up to 5 pages',
      'Your own email address, like info@yourbusiness.ca',
      'Full setup for Google, ChatGPT and other AI tools',
      'Titles and descriptions written for every page',
      'Tap-to-call, map and WhatsApp buttons',
      'Spam protection on your contact form',
    ],
  },
}

export const PLAN_LIST: Plan[] = [PLANS.basic, PLANS.premium]
export const FROM_PRICE = PLANS.basic.monthly

/** Clients who leave before this many months may be charged part of our costs. Explained only in src/pages/Terms.tsx. */
export const EARLY_MONTHS = 6

export function isPlanId(value: unknown): value is PlanId {
  return value === 'basic' || value === 'premium'
}

/** Recorded on every subscription. Change it together with the date in src/pages/Terms.tsx. */
export const TERMS_VERSION = '2027-01-02.2'
