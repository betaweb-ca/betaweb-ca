/** Asks /api/checkout for a Website Plan session and redirects to Stripe. Throws on failure. */
export async function startCheckout(): Promise<void> {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/')
  const res = await fetch(`${base}api/checkout`, { method: 'POST' })
  const data = (await res.json().catch(() => null)) as { url?: string; error?: string } | null
  if (!res.ok || !data?.url) throw new Error(data?.error ?? 'checkout_failed')
  window.location.assign(data.url)
}
