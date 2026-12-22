import type Stripe from 'stripe'
import { getSiteOrigin, getStripeClient, getStripeConfig, type StripeServerConfig } from '../src/server/stripe.js'

/**
 * POST /api/portal — creates a Stripe Customer Portal session for a verified completed
 * Checkout Session ID (cs_test_... / cs_live_...).
 *
 * Accepting the customer's unguessable Checkout Session ID avoids requiring customer
 * enumeration or an external database while still letting paying clients update their
 * card, download invoices/receipts, or cancel their month-to-month subscription anytime.
 */
const SESSION_ID_RE = /^cs_(test|live)_[A-Za-z0-9]{10,120}$/

type Body = {
  sessionId?: unknown
}

export async function handlePortal(
  request: Request,
  options?: { stripe?: Stripe; config?: StripeServerConfig },
): Promise<Response> {
  const config = options?.config ?? getStripeConfig()
  const stripe = options?.stripe ?? getStripeClient()
  if (!stripe) {
    return Response.json({ error: 'not_configured' }, { status: 503 })
  }

  const raw = await request.json().catch(() => null)
  const body = (typeof raw === 'object' && raw !== null ? raw : {}) as Body
  const sessionId = typeof body.sessionId === 'string' ? body.sessionId.trim() : ''

  if (!SESSION_ID_RE.test(sessionId)) {
    return Response.json({ error: 'invalid_session' }, { status: 400 })
  }

  const origin = getSiteOrigin(request)
  const returnPath = sessionId.startsWith('cs_live_') ? '/clients' : '/clients'

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId)
    const customerId = typeof session.customer === 'string' ? session.customer : session.customer?.id
    const verified = session.payment_status === 'paid' || session.status === 'complete'

    if (!customerId || !verified) {
      return Response.json({ error: 'session_not_eligible' }, { status: 403 })
    }

    const portalSession = await stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: `${origin}${returnPath}`,
      ...(config.portalConfigurationId ? { configuration: config.portalConfigurationId } : {}),
    })

    return Response.json({ url: portalSession.url })
  } catch (error) {
    console.error('[portal] Failed to create Customer Portal session', error)
    return Response.json({ error: 'portal_failed' }, { status: 500 })
  }
}

export async function POST(request: Request): Promise<Response> {
  return handlePortal(request)
}
