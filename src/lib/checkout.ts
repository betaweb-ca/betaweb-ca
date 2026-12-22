export type CheckoutRequest =
  | { kind: 'plan'; returnTo?: 'home' | 'clients' }
  | { kind: 'payment'; amount: number; description?: string; reference?: string }

function apiBase(): string {
  return import.meta.env.BASE_URL.replace(/\/?$/, '/')
}

function createIdempotencyKey(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `bw-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
}

/** Asks /api/checkout for a Stripe Checkout session and redirects to it. Throws on failure. */
export async function startCheckout(request: CheckoutRequest, idempotencyKey?: string): Promise<void> {
  const res = await fetch(`${apiBase()}api/checkout`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Idempotency-Key': idempotencyKey || createIdempotencyKey(),
    },
    body: JSON.stringify(request),
  })
  const data = (await res.json().catch(() => null)) as { url?: string; error?: string } | null
  if (!res.ok || !data?.url) throw new Error(data?.error ?? 'checkout_failed')
  window.location.assign(data.url)
}

/** Opens the Stripe Customer Portal for a verified completed Checkout session (invoices, cards, cancellation). */
export async function openCustomerPortal(sessionId: string): Promise<void> {
  const res = await fetch(`${apiBase()}api/portal`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sessionId }),
  })
  const data = (await res.json().catch(() => null)) as { url?: string; error?: string } | null
  if (!res.ok || !data?.url) throw new Error(data?.error ?? 'portal_failed')
  window.location.assign(data.url)
}
