import type { PlanId, SetupChoice } from './plans'

/** Asks /api/checkout for a session for the chosen plan and redirects to Stripe. Throws on failure. */
export async function startCheckout(plan: PlanId, setup: SetupChoice): Promise<void> {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/')
  const res = await fetch(`${base}api/checkout`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ plan, setup }),
  })
  const data = (await res.json().catch(() => null)) as { url?: string; error?: string } | null
  if (!res.ok || !data?.url) throw new Error(data?.error ?? 'checkout_failed')
  window.location.assign(data.url)
}
