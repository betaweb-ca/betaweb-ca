// Single source of truth for plan pricing and contact details.
// Keep PLAN in sync with api/checkout.ts (the server charges these amounts).
export const PLAN = {
  monthly: 59,
  prepaidMonths: 6,
  currency: 'CAD',
} as const

export const UPFRONT = PLAN.monthly * PLAN.prepaidMonths // $354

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
