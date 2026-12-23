// Single source of truth for plan pricing and contact details.
// Keep PLAN in sync with api/checkout.ts (the server charges these amounts).
export const PLAN = {
  monthly: 59,
  minimumMonths: 6,
  currency: 'CAD',
} as const

// Stripe's no-code customer portal: the customer signs in with a link sent to their email.
// Set VITE_STRIPE_PORTAL_URL to override it, for example with the sandbox link while testing.
const portalOverride: string | undefined = import.meta.env.VITE_STRIPE_PORTAL_URL
export const BILLING_PORTAL_URL = portalOverride?.startsWith('https://billing.stripe.com/p/login/')
  ? portalOverride
  : 'https://billing.stripe.com/p/login/3cIeV6g8y5dr7hY3pZfMA00'

// betaweb.ca has no mail setup (no MX records), so use the Gmail address until it does.
export const EMAIL = 'betaweb.ca@gmail.com'
export const WHATSAPP_NUMBER = '16477030295'
export const WHATSAPP_DISPLAY = '+1 (647) 703-0295'

export function whatsappLink(text?: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ''}`
}

/** Pre-written WhatsApp messages. The blank lines are for the visitor to fill in. */
export const DRAFTS = {
  general: `Hi Betaweb! I found you through your website and I'm interested in a website for my business.

Business name:
What we do:
What I need help with: `,
  planQuestion: `Hi Betaweb! I'm looking at the $${PLAN.monthly}/month website plan and have a question before signing up.

Business name:
My question: `,
  planSignup: `Hi Betaweb! I'd like to sign up for the $${PLAN.monthly}/month website plan, but the online checkout didn't work for me.

Name:
Business name:
Email: `,
  justSignedUp: `Hi Betaweb! I just signed up for the website plan and I'm ready to book my discovery call.

Name:
Business name:
Best days and times to call: `,
  signupCancelled: `Hi Betaweb! I started signing up for the website plan but didn't finish. I have a question first.

Business name:
My question: `,
  onlineStore: `Hi Betaweb! I'd like to talk about building an online store.

Business name:
What we sell:
Roughly how many products:
Current website (if any): `,
  biggerProject: `Hi Betaweb! I have a bigger project I'd like to discuss, such as a web app, client portal or booking system.

Company name:
What we need:
Ideal timeline: `,
  invoice: `Hi Betaweb! I'm an existing client and I have a question about an invoice or payment link.

Business name:
Invoice number:
My question: `,
  clientSupport: `Hi Betaweb! I'm an existing client and need help with my website or plan.

Business name:
Website:
What I need: `,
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
