import type Stripe from 'stripe'
import { addMonths } from './minimum-term.js'

/** Stripe ends a plan at a billing date, which can differ from the sign-up time by a few seconds. */
const DAY = 24 * 60 * 60

/**
 * True when a plan ended before the early_months recorded at checkout, so the terms allow a charge.
 * Plans sold for a few minutes on 2027-01-02 recorded setup_months instead. Older plans recorded neither and never match.
 */
export function leftEarly(sub: Stripe.Subscription): boolean {
  if (sub.status !== 'canceled' || !sub.ended_at) return false
  const months = Number(sub.metadata?.early_months ?? sub.metadata?.setup_months)
  if (!Number.isInteger(months) || months < 1) return false
  return sub.ended_at + DAY < addMonths(sub.start_date, months)
}
