// Single source of truth for plan pricing and contact details.
// Keep PLAN in sync with api/checkout.ts (the server charges these amounts).
export const PLAN = {
  monthly: 59,
  minimumMonths: 6,
  currency: 'CAD',
} as const

// Stripe's no-code customer portal: the customer signs in with a code sent to their email.
// The default is the sandbox link. Set VITE_STRIPE_PORTAL_URL to the live link when going live.
export const BILLING_PORTAL_URL: string =
  import.meta.env.VITE_STRIPE_PORTAL_URL || 'https://billing.stripe.com/p/login/test_8x24gza2o3Yw8rc0Z5ds400'

export const EMAIL = 'hello@betaweb.ca'
export const WHATSAPP_NUMBER = '16477030295'
export const WHATSAPP_DISPLAY = '+1 (647) 703-0295'

export function whatsappLink(text?: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ''}`
}

export const INCLUDED = [
  'Custom design, never a template',
  'Mobile-first, fast-loading build',
  'Hosting & SSL security',
  'Domain name, registered & renewed',
  'Ongoing edits & updates',
  'SEO-ready setup',
  'Contact form with instant alerts',
  'Real human support on WhatsApp',
]
