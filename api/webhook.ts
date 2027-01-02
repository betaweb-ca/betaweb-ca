import type Stripe from 'stripe'
import { emailOwner } from '../src/server/leads.js'
import { correctedCancelAt } from '../src/server/minimum-term.js'
import { draftSetupInvoice, setupFeeDue } from '../src/server/setup-fee.js'
import { getStripeClient, getStripeConfig, type StripeServerConfig } from '../src/server/stripe.js'

/**
 * POST /api/webhook — signature-verified Stripe webhook endpoint.
 *
 * Handles checkout completion (including async payment methods), recurring subscription
 * lifecycle, invoice events, customer/payment method changes, and risk events
 * (disputes, refunds, early fraud warnings).
 *
 * Required env vars:
 *   STRIPE_SECRET_KEY      (or rk_... that can read events' objects and write subscriptions, invoices and invoice items)
 *   STRIPE_WEBHOOK_SECRET  (whsec_... from Stripe Dashboard or `stripe listen`)
 */

type Logger = Pick<Console, 'info' | 'warn' | 'error'>

function summarizeSession(session: Stripe.Checkout.Session) {
  const businessField = session.custom_fields?.find((f) => f.key === 'business_name')
  const businessName = businessField?.text?.value ?? ''
  const taxAmount = session.total_details?.amount_tax ?? 0
  return {
    sessionId: session.id,
    mode: session.mode,
    paymentStatus: session.payment_status,
    status: session.status,
    amountTotal: session.amount_total,
    taxAmount,
    currency: session.currency,
    customerId: typeof session.customer === 'string' ? session.customer : session.customer?.id ?? null,
    subscriptionId:
      typeof session.subscription === 'string' ? session.subscription : session.subscription?.id ?? null,
    invoiceId: typeof session.invoice === 'string' ? session.invoice : session.invoice?.id ?? null,
    paymentIntentId:
      typeof session.payment_intent === 'string' ? session.payment_intent : session.payment_intent?.id ?? null,
    businessName,
    reference: session.metadata?.reference ?? '',
    source: session.metadata?.source ?? '',
    flow: session.metadata?.flow ?? '',
  }
}

export async function processStripeEvent(stripe: Stripe, event: Stripe.Event, log: Logger = console): Promise<void> {
  switch (event.type) {
    case 'checkout.session.completed':
    case 'checkout.session.async_payment_succeeded': {
      const session = event.data.object as Stripe.Checkout.Session
      // Never fulfill unpaid sessions (e.g. delayed-notification payment methods before settlement).
      if (session.payment_status === 'unpaid') {
        log.info('[stripe:webhook] Checkout session completed but payment still unpaid — awaiting async settlement', {
          event: event.type,
          ...summarizeSession(session),
        })
        return
      }
      log.info('[stripe:webhook] Checkout payment confirmed', {
        event: event.type,
        ...summarizeSession(session),
      })
      return
    }

    case 'checkout.session.async_payment_failed': {
      const session = event.data.object as Stripe.Checkout.Session
      log.warn('[stripe:webhook] Async checkout payment failed — do NOT fulfill', {
        event: event.type,
        ...summarizeSession(session),
      })
      return
    }

    case 'customer.subscription.created':
    case 'customer.subscription.updated':
    case 'customer.subscription.deleted': {
      // Retrieve fresh subscription state from Stripe so out-of-order events never leave stale state.
      const subId = (event.data.object as Stripe.Subscription).id
      const sub = await stripe.subscriptions.retrieve(subId)
      // Plans sold before 2026-12-28 only: early cancellations run to the end of the minimum term. A failure here makes Stripe retry.
      const cancelAt = correctedCancelAt(sub)
      if (cancelAt) {
        await stripe.subscriptions.update(sub.id, { cancel_at: cancelAt, proration_behavior: 'none' })
        log.info('[stripe:webhook] Early cancellation moved to the end of the minimum term', {
          subscriptionId: sub.id,
          cancelAt,
        })
      }
      const fee = setupFeeDue(sub)
      if (fee) {
        const invoiceId = await draftSetupInvoice(stripe, sub, fee, getStripeConfig()).catch(async (error: unknown) => {
          // Most likely the Stripe key cannot write invoices. Tell us, or let Stripe retry if we can't be told.
          log.error('[stripe:webhook] Could not draft the setup fee invoice', error)
          const told = await emailOwner(
            'Plan ended early: setup fee invoice not created',
            `A client with free setup left early, but the draft invoice for the $${fee} setup fee could not be created. Create it in Stripe if you want to charge it:\nhttps://dashboard.stripe.com/subscriptions/${sub.id}`,
          ).catch(() => false)
          if (!told) throw error
          return null
        })
        if (!invoiceId) return
        log.warn('[stripe:webhook] Plan ended early: setup fee invoice drafted for review', { subscriptionId: sub.id, invoiceId })
        // The draft is saved, so a failed email must not make Stripe retry.
        await emailOwner(
          'Plan ended early: review the setup fee invoice',
          `A client with free setup left early. A draft invoice for the $${fee} setup fee is waiting in Stripe. Nothing has been sent to the client.\n\nSend it, or delete it if the fee should not apply:\nhttps://dashboard.stripe.com/invoices/${invoiceId}`,
        ).catch((error: unknown) => log.error('[stripe:webhook] Could not email us about the setup fee invoice', error))
      }
      log.info('[stripe:webhook] Subscription state synced', {
        event: event.type,
        subscriptionId: sub.id,
        status: sub.status,
        cancelAtPeriodEnd: sub.cancel_at_period_end,
        trialEnd: sub.trial_end,
        customerId: typeof sub.customer === 'string' ? sub.customer : sub.customer.id,
      })
      return
    }

    case 'invoice.paid': {
      const invoice = event.data.object as Stripe.Invoice
      log.info('[stripe:webhook] Invoice paid', {
        invoiceId: invoice.id,
        number: invoice.number,
        amountPaid: invoice.amount_paid,
        currency: invoice.currency,
        customerId: typeof invoice.customer === 'string' ? invoice.customer : invoice.customer?.id ?? null,
        hostedInvoiceUrl: invoice.hosted_invoice_url,
      })
      return
    }

    case 'invoice.payment_failed': {
      const invoice = event.data.object as Stripe.Invoice
      log.warn('[stripe:webhook] Invoice payment failed', {
        invoiceId: invoice.id,
        attemptCount: invoice.attempt_count,
        nextPaymentAttempt: invoice.next_payment_attempt,
        customerId: typeof invoice.customer === 'string' ? invoice.customer : invoice.customer?.id ?? null,
      })
      return
    }

    case 'customer.updated': {
      const customer = event.data.object as Stripe.Customer
      log.info('[stripe:webhook] Customer updated', {
        customerId: customer.id,
        email: customer.email,
        taxExempt: customer.tax_exempt ?? 'none',
      })
      return
    }

    case 'payment_method.attached':
    case 'payment_method.detached': {
      const pm = event.data.object as Stripe.PaymentMethod
      log.info('[stripe:webhook] Payment method changed', {
        event: event.type,
        paymentMethodId: pm.id,
        type: pm.type,
      })
      return
    }

    case 'charge.dispute.created': {
      // Retrieve fresh dispute details for risk review.
      const disputeId = (event.data.object as Stripe.Dispute).id
      const dispute = await stripe.disputes.retrieve(disputeId)
      log.error('[stripe:risk] Dispute created — immediate action required', {
        disputeId: dispute.id,
        chargeId: typeof dispute.charge === 'string' ? dispute.charge : dispute.charge.id,
        amount: dispute.amount,
        currency: dispute.currency,
        reason: dispute.reason,
        status: dispute.status,
      })
      return
    }

    case 'charge.refunded': {
      const charge = event.data.object as Stripe.Charge
      log.warn('[stripe:risk] Charge refunded', {
        chargeId: charge.id,
        amountRefunded: charge.amount_refunded,
        currency: charge.currency,
      })
      return
    }

    case 'radar.early_fraud_warning.created': {
      const efw = event.data.object as Stripe.Radar.EarlyFraudWarning
      log.error('[stripe:risk] Early fraud warning received', {
        efwId: efw.id,
        chargeId: typeof efw.charge === 'string' ? efw.charge : efw.charge?.id ?? null,
        fraudType: efw.fraud_type,
        actionable: efw.actionable,
      })
      return
    }

    default:
      return
  }
}

export async function handleWebhook(
  request: Request,
  options?: { stripe?: Stripe; config?: StripeServerConfig; log?: Logger },
): Promise<Response> {
  const config = options?.config ?? getStripeConfig()
  const stripe = options?.stripe ?? getStripeClient()
  const log = options?.log ?? console

  if (!stripe || !config.webhookSecret) {
    return Response.json({ error: 'not_configured' }, { status: 503 })
  }

  const signature = request.headers.get('stripe-signature')
  if (!signature) {
    return Response.json({ error: 'missing_signature' }, { status: 400 })
  }

  const rawBody = await request.text()

  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, config.webhookSecret)
  } catch (error) {
    log.warn('[stripe:webhook] Invalid signature', error instanceof Error ? error.message : String(error))
    return Response.json({ error: 'invalid_signature' }, { status: 400 })
  }

  try {
    await processStripeEvent(stripe, event, log)
    return Response.json({ received: true })
  } catch (error) {
    log.error('[stripe:webhook] Handler failed', error)
    return Response.json({ error: 'handler_failed' }, { status: 500 })
  }
}

export async function POST(request: Request): Promise<Response> {
  return handleWebhook(request)
}
