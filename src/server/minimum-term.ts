import type Stripe from 'stripe'

export const MINIMUM_MONTHS = 6
export const PLAN_ID = 'website-59'
/** Recorded on every subscription. Change it together with the date in src/pages/Terms.tsx. */
export const TERMS_VERSION = '2026-12-22'

/** Adds calendar months in UTC, clamped to the last day of the month, matching Stripe's billing dates. */
export function addMonths(unixSeconds: number, months: number): number {
  const from = new Date(unixSeconds * 1000)
  const to = new Date(from)
  to.setUTCDate(1)
  to.setUTCMonth(to.getUTCMonth() + months)
  const lastDay = new Date(Date.UTC(to.getUTCFullYear(), to.getUTCMonth() + 1, 0)).getUTCDate()
  to.setUTCDate(Math.min(from.getUTCDate(), lastDay))
  return Math.floor(to.getTime() / 1000)
}

/**
 * If a plan is set to cancel before its minimum term ends, returns the date it should end instead.
 * To let a client go early, cancel immediately in Stripe or set the metadata minimum_waived=true.
 */
export function correctedCancelAt(sub: Stripe.Subscription): number | null {
  if (sub.metadata?.plan !== PLAN_ID || sub.metadata.minimum_waived === 'true') return null
  if (sub.status === 'canceled' || !sub.cancel_at) return null
  const months = Number(sub.metadata.minimum_months)
  if (!Number.isInteger(months) || months < 1) return null
  const minimumEnd = addMonths(sub.billing_cycle_anchor, months)
  return sub.cancel_at < minimumEnd ? minimumEnd : null
}
