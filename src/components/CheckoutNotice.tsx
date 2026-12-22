import { useEffect, useState } from 'react'
import { BILLING_PORTAL_URL, whatsappLink } from '../lib/site'
import { Check, Plus } from './ui'

type Result = 'success' | 'cancelled'

/** Shows the outcome when a visitor returns from Stripe Checkout (?checkout=success|cancelled). */
export default function CheckoutNotice() {
  const [result, setResult] = useState<Result | null>(null)
  useEffect(() => {
    const url = new URL(window.location.href)
    const value = url.searchParams.get('checkout')
    if (value !== 'success' && value !== 'cancelled') return
    setResult(value)
    url.searchParams.delete('checkout')
    window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`)
  }, [])

  if (!result) return null
  const success = result === 'success'

  return (
    <div className="fixed inset-x-3 bottom-3 z-[60] flex justify-center sm:bottom-6">
      <div
        role="status"
        className="flex w-full max-w-[560px] animate-fade-up items-start gap-4 rounded-[20px] bg-ink p-5 text-paper shadow-[0_30px_80px_-20px_rgba(14,14,12,0.6)] ring-1 ring-paper/10"
      >
        <span
          className={`grid size-9 shrink-0 place-items-center rounded-full ${success ? 'bg-signal text-ink' : 'bg-paper/10 text-paper'}`}
        >
          {success ? <Check className="size-4" /> : <Plus className="size-4 rotate-45" />}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[17px] font-medium tracking-[-0.02em]">
            {success ? 'You’re in. Welcome to Betaweb!' : 'Checkout cancelled. No charge was made.'}
          </p>
          <p className="mt-1 text-[14.5px] leading-relaxed text-paper/60">
            {success
              ? 'Payment received. We’ll message you within one business day to book your discovery call.'
              : 'Have a question before signing up? We’re happy to help.'}{' '}
            <a
              href={whatsappLink(success ? 'Hi Betaweb! I just signed up.' : 'Hi Betaweb! I have a question about signing up.')}
              target="_blank"
              rel="noopener noreferrer"
              className="text-signal underline underline-offset-4"
            >
              {success ? 'Say hi on WhatsApp' : 'Chat on WhatsApp'}
            </a>
          </p>
          {success && (
            <a
              href={BILLING_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-full bg-paper/10 px-3.5 py-1.5 text-[13.5px] font-medium text-paper transition-colors hover:bg-paper/20"
            >
              Manage billing & invoices ↗
            </a>
          )}
        </div>
        <button
          type="button"
          onClick={() => setResult(null)}
          aria-label="Dismiss"
          className="grid size-8 shrink-0 place-items-center rounded-full text-paper/50 transition-colors hover:bg-paper/10 hover:text-paper"
        >
          <Plus className="size-3.5 rotate-45" />
        </button>
      </div>
    </div>
  )
}
