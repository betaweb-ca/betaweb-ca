import type Stripe from 'stripe'

/**
 * Subscriptions made before 2026-12-28 agreed to a 6-month minimum, recorded in their Stripe metadata.
 * New plans are month to month and never match this ID.
 */
const LEGACY_PLAN_ID = 'website-59'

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
  if (sub.metadata?.plan !== LEGACY_PLAN_ID || sub.metadata.minimum_waived === 'true') return null
  if (sub.status === 'canceled' || !sub.cancel_at) return null
  const months = Number(sub.metadata.minimum_months)
  if (!Number.isInteger(months) || months < 1) return null
  const minimumEnd = addMonths(sub.billing_cycle_anchor, months)
  return sub.cancel_at < minimumEnd ? minimumEnd : null
}
