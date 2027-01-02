import { useEffect, useState, type ReactNode } from 'react'
import { startCheckout } from '../lib/checkout'
import type { PlanId, SetupChoice } from '../lib/plans'
import { DRAFTS, whatsappLink } from '../lib/site'
import { ArrowUpRight } from './ui'

/** Pill button that goes straight to Stripe checkout for one plan. Falls back to WhatsApp if checkout is unavailable. */
export default function SignUpButton({
  plan,
  setup = 'waived',
  children,
  variant = 'ink',
  className = '',
}: {
  plan: PlanId
  setup?: SetupChoice
  children: ReactNode
  variant?: 'ink' | 'signal' | 'line'
  className?: string
}) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle')

  // Reset if the visitor comes back from Stripe with the browser's back button.
  useEffect(() => {
    const onShow = (e: PageTransitionEvent) => e.persisted && setStatus('idle')
    window.addEventListener('pageshow', onShow)
    return () => window.removeEventListener('pageshow', onShow)
  }, [])

  const ink = variant === 'ink'
  const style = `group inline-flex items-center gap-3 rounded-full py-1.5 pl-5 pr-1.5 text-[15px] font-medium tracking-[-0.01em] transition-colors duration-300 ${
    variant === 'line' ? 'border border-ink/25 hover:border-ink' : ink ? 'bg-ink text-paper hover:bg-ink-3' : 'bg-signal text-ink hover:bg-[#e2ff73]'
  } ${className}`
  const knob = (
    <span className={`grid size-8 shrink-0 place-items-center rounded-full ${ink ? 'bg-signal text-ink' : 'bg-ink text-signal'}`}>
      {status === 'loading' ? (
        <span className="size-3.5 animate-spin rounded-full border-2 border-current/30 border-t-current" />
      ) : (
        <ArrowUpRight className="size-3.5 transition-transform duration-500 ease-expo group-hover:rotate-45" />
      )}
    </span>
  )

  if (status === 'error') {
    return (
      <a href={whatsappLink(DRAFTS.planSignup)} target="_blank" rel="noopener noreferrer" className={style}>
        Sign up on WhatsApp
        {knob}
      </a>
    )
  }

  return (
    <button
      type="button"
      disabled={status === 'loading'}
      onClick={async () => {
        setStatus('loading')
        try {
          await startCheckout(plan, setup)
        } catch {
          setStatus('error')
        }
      }}
      className={`${style} disabled:cursor-wait disabled:opacity-80`}
    >
      {children}
      {knob}
    </button>
  )
}
