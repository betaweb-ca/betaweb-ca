import type Stripe from 'stripe'
import { addMonths } from './minimum-term.js'
import { TAX_CODE_WEBSITE, type StripeServerConfig } from './stripe.js'

/** Stripe ends a plan at a billing date, which can differ from the sign-up time by a few seconds. */
const DAY = 24 * 60 * 60

/**
 * The setup fee in dollars that a plan owes, or null. We waive the fee for clients who stay, so it
 * becomes due when a plan ends before the months recorded at checkout. Plans without that record owe nothing.
 * To let a client go without the fee, set setup_forgiven=true in the subscription metadata before it ends.
 */
export function setupFeeDue(sub: Stripe.Subscription): number | null {
  const m = sub.metadata
  if (m?.setup !== 'waived' || m.setup_forgiven === 'true' || m.setup_invoice) return null
  if (sub.status !== 'canceled' || !sub.ended_at) return null
  const fee = Number(m.setup_fee)
  const months = Number(m.setup_months)
  if (!(fee > 0) || !Number.isInteger(months) || months < 1) return null
  return sub.ended_at + DAY < addMonths(sub.start_date, months) ? fee : null
}

/** Prepares a draft invoice for the fee. We review it in Stripe and send it ourselves. */
export async function draftSetupInvoice(stripe: Stripe, sub: Stripe.Subscription, fee: number, config: StripeServerConfig): Promise<string> {
  const customer = typeof sub.customer === 'string' ? sub.customer : sub.customer.id
  // Stripe can deliver an event more than once. The keys and the note on the subscription prevent a second invoice.
  const invoice = await stripe.invoices.create(
    {
      customer,
      auto_advance: false,
      collection_method: 'send_invoice',
      days_until_due: 14,
      pending_invoice_items_behavior: 'exclude',
      automatic_tax: { enabled: config.automaticTax },
      metadata: { setup_fee_for: sub.id },
    },
    { idempotencyKey: `setup-fee-invoice-${sub.id}` },
  )
  await stripe.invoiceItems.create(
    {
      customer,
      invoice: invoice.id,
      currency: 'cad',
      amount: Math.round(fee * 100),
      description: 'Website setup fee, waived at sign-up for clients who stay (see betaweb.ca/terms)',
      tax_behavior: config.taxBehavior,
      tax_code: TAX_CODE_WEBSITE,
    },
    { idempotencyKey: `setup-fee-item-${sub.id}` },
  )
  await stripe.subscriptions.update(sub.id, { metadata: { setup_invoice: invoice.id } })
  return invoice.id
}
