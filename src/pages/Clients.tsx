import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router'
import { ButtonLink, Check, Container, Lock, Logo, Plus, Reveal, StatusDot, WhatsApp } from '../components/ui'
import { openCustomerPortal, startCheckout } from '../lib/checkout'
import { EMAIL, PLAN, UPFRONT, WHATSAPP_DISPLAY, whatsappLink } from '../lib/site'

const cad = new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' })
const MIN_AMOUNT = 1
const MAX_AMOUNT = 50_000

type Kind = 'plan' | 'payment'
type Status = 'idle' | 'loading' | 'error' | 'invalid'

function parseAmount(raw: string | null): number | null {
  if (!raw) return null
  const value = Number(raw.replace(/[$,\s]/g, ''))
  if (!Number.isFinite(value) || value < MIN_AMOUNT || value > MAX_AMOUNT) return null
  return Math.round(value * 100) / 100
}

const assurances: { icon: ReactNode; title: string; body: string }[] = [
  {
    icon: <Lock className="size-4" />,
    title: 'Secured by Stripe',
    body: 'Your card details go straight to Stripe’s encrypted checkout. They never touch our servers.',
  },
  {
    icon: <Check className="size-4" />,
    title: 'Instant receipt',
    body: 'A receipt is emailed to you the moment your payment goes through.',
  },
  {
    icon: <WhatsApp className="size-4" />,
    title: 'Questions?',
    body: `Message us on WhatsApp at ${WHATSAPP_DISPLAY} before or after you pay.`,
  },
]

/**
 * Shareable client payment page (/clients, alias /pay).
 *
 * Pre-filled links: /clients?amount=1200&for=Online%20store%20deposit&ref=INV-0042
 *   amount — locks the payment to this amount (CAD, $1–$50,000)
 *   for    — what the payment is for
 *   ref    — invoice or quote number
 * /clients?type=plan opens on the $59/month Website Plan (the default without an amount).
 */
export default function Clients() {
  const [params] = useSearchParams()
  const [preset] = useState(() => ({
    amount: parseAmount(params.get('amount')),
    description: (params.get('for') ?? '').slice(0, 120),
    reference: (params.get('ref') ?? '').slice(0, 60),
  }))
  const result = params.get('status')
  const sessionId = params.get('session_id')
  const locked = preset.amount !== null

  const [kind, setKind] = useState<Kind>(locked || params.get('type') === 'payment' ? 'payment' : 'plan')
  const [amount, setAmount] = useState(locked ? String(preset.amount) : '')
  const [description, setDescription] = useState(preset.description)
  const [reference, setReference] = useState(preset.reference)
  const [status, setStatus] = useState<Status>('idle')
  const [portalLoading, setPortalLoading] = useState(false)
  const [portalError, setPortalError] = useState(false)

  useEffect(() => {
    document.title = 'Client payments | Betaweb'
    // Keep the payment page out of search results.
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex'
    document.head.appendChild(meta)
    // Reset the button if the client returns from Stripe with the back button.
    const onShow = (e: PageTransitionEvent) => e.persisted && setStatus('idle')
    window.addEventListener('pageshow', onShow)
    return () => {
      meta.remove()
      window.removeEventListener('pageshow', onShow)
    }
  }, [])

  const amountValue = locked ? preset.amount : parseAmount(amount)

  const pay = async (e?: FormEvent) => {
    e?.preventDefault()
    if (kind === 'payment' && amountValue === null) {
      setStatus('invalid')
      return
    }
    setStatus('loading')
    try {
      if (kind === 'plan') {
        await startCheckout({ kind: 'plan', returnTo: 'clients' })
      } else {
        await startCheckout({
          kind: 'payment',
          amount: amountValue as number,
          description: description.trim() || undefined,
          reference: reference.trim() || undefined,
        })
      }
    } catch {
      setStatus('error')
    }
  }

  const loading = status === 'loading'
  const label = 'font-mono text-[11px] uppercase tracking-[0.14em] text-paper/50'
  const field =
    'w-full border-b border-paper/20 bg-transparent py-3 text-[17px] tracking-[-0.01em] text-paper outline-none transition-colors placeholder:text-paper/30 focus:border-signal'

  return (
    <div className="flex min-h-svh flex-col">
      <header className="absolute inset-x-0 top-0 z-50">
        <Container className="flex h-[72px] items-center justify-between gap-4">
          <Link to="/" aria-label="Betaweb home">
            <Logo />
          </Link>
          <div className="flex items-center gap-4 sm:gap-6">
            <a
              href={whatsappLink('Hi Betaweb! I have a question about a payment.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[14px] text-ink/65 transition-colors hover:text-ink"
            >
              <WhatsApp className="size-4" />
              <span className="hidden sm:inline">Need help?</span>
            </a>
            <Link
              to="/"
              className="inline-flex h-10 items-center rounded-full border border-ink/15 px-4 font-mono text-[11.5px] uppercase tracking-[0.12em] transition-colors hover:border-ink/40"
            >
              Back to site
            </Link>
          </div>
        </Container>
      </header>

      <main id="main" className="flex-1 pb-20 pt-[108px] sm:pb-28 sm:pt-[140px]">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="flex items-center gap-2.5 font-mono text-[11.5px] uppercase tracking-[0.16em] text-ink/60">
                <StatusDot /> Client payments
              </p>
              <h1 className="mt-6 text-[clamp(2.7rem,5.6vw,5.25rem)] font-medium leading-[0.93] tracking-[-0.055em]">
                Pay for your{' '}
                <span className="font-serif font-normal italic tracking-[-0.02em]">Betaweb service.</span>
              </h1>
              <p className="mt-6 max-w-[40ch] text-[17px] leading-relaxed text-ink/65 sm:text-[18px]">
                A secure place to pay for your website plan, a project deposit or an invoice. You’ll enter your card
                details on Stripe’s checkout in the next step.
              </p>
            </Reveal>

            <Reveal delay={120}>
              <ul className="mt-10 hidden border-t border-ink/12 sm:block">
                {assurances.map((a) => (
                  <li key={a.title} className="flex gap-4 border-b border-ink/12 py-5">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ink text-signal">{a.icon}</span>
                    <span>
                      <span className="block text-[16px] font-medium tracking-[-0.015em]">{a.title}</span>
                      <span className="mt-1 block max-w-[40ch] text-[14.5px] leading-relaxed text-ink/60">{a.body}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={160} className="lg:col-span-7 lg:col-start-6 xl:col-span-6 xl:col-start-7">
            {result === 'success' ? (
              <div className="grain rounded-[28px] bg-ink p-7 text-paper sm:p-12" role="status">
                <span className="grid size-14 place-items-center rounded-full bg-signal text-ink">
                  <Check className="size-6" />
                </span>
                <h2 className="mt-8 text-[clamp(2.1rem,4vw,3.4rem)] font-medium leading-[1] tracking-[-0.05em]">
                  Payment received.{' '}
                  <span className="font-serif font-normal italic tracking-[-0.02em]">Thank you.</span>
                </h2>
                <p className="mt-5 max-w-[44ch] text-[16.5px] leading-relaxed text-paper/60">
                  Your receipt is on its way to your inbox. If we need anything else from you, we’ll message you within
                  one business day.
                </p>
                <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
                  {sessionId ? (
                    <button
                      type="button"
                      disabled={portalLoading}
                      onClick={async () => {
                        setPortalLoading(true)
                        setPortalError(false)
                        try {
                          await openCustomerPortal(sessionId)
                        } catch {
                          setPortalLoading(false)
                          setPortalError(true)
                        }
                      }}
                      className="inline-flex items-center gap-2 rounded-full bg-signal px-5 py-2.5 text-[15px] font-medium text-ink transition-colors hover:bg-[#e2ff73] disabled:cursor-wait disabled:opacity-80"
                    >
                      <Lock className="size-4" />
                      {portalLoading ? 'Opening billing portal…' : 'Manage billing & invoices'}
                    </button>
                  ) : (
                    <ButtonLink href="/" variant="signal">
                      Back to betaweb.ca
                    </ButtonLink>
                  )}
                  {sessionId && (
                    <Link to="/" className="text-[15px] font-medium text-paper/70 transition-colors hover:text-paper">
                      Back to betaweb.ca
                    </Link>
                  )}
                  <a
                    href={whatsappLink('Hi Betaweb! I just made a payment.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[15px] font-medium text-paper/80 hover:text-paper"
                  >
                    <WhatsApp className="size-4" /> Message us
                  </a>
                </div>
                {portalError && (
                  <p role="alert" className="mt-4 text-[14px] text-paper/70">
                    Couldn’t open the billing portal automatically — message us on WhatsApp and we’ll send your invoice or
                    update your billing right away.
                  </p>
                )}
              </div>
            ) : (
              <div className="grain rounded-[28px] bg-ink p-6 text-paper sm:p-10">
                {result === 'cancelled' && (
                  <p className="mb-7 flex items-center gap-3 rounded-xl bg-paper/[0.07] px-4 py-3 text-[14.5px] text-paper/80">
                    <Plus className="size-3.5 shrink-0 rotate-45" /> Checkout cancelled. No charge was made.
                  </p>
                )}

                <fieldset disabled={loading}>
                  <legend className={label}>What are you paying for?</legend>
                  <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-2xl bg-paper/[0.06] p-1.5">
                    {(
                      [
                        ['plan', 'Website Plan', `$${PLAN.monthly}/month`],
                        ['payment', 'Project or invoice', locked ? cad.format(preset.amount as number) : 'Any amount'],
                      ] as const
                    ).map(([value, title, hint]) => (
                      <label key={value} className="cursor-pointer">
                        <input
                          type="radio"
                          name="kind"
                          value={value}
                          checked={kind === value}
                          onChange={() => {
                            setKind(value)
                            setStatus('idle')
                          }}
                          className="peer sr-only"
                        />
                        <span className="flex h-full flex-col rounded-xl px-4 py-3 text-paper/70 transition-colors hover:text-paper peer-checked:bg-paper peer-checked:text-ink peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-paper">
                          <span className="text-[15px] font-medium tracking-[-0.015em] sm:text-[16px]">{title}</span>
                          <span className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.1em] opacity-60">{hint}</span>
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <form key={kind} onSubmit={pay} className="mt-8 animate-fade-up" noValidate>
                  {kind === 'plan' ? (
                    <div>
                      <p className="flex items-end gap-3">
                        <span className="text-[clamp(3.75rem,7vw,5.5rem)] font-medium leading-[0.85] tracking-[-0.06em]">
                          ${PLAN.monthly}
                        </span>
                        <span className="pb-1 text-[18px] tracking-[-0.02em] text-paper/70">
                          /month <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/45">CAD</span>
                        </span>
                      </p>
                      <p className="mt-4 max-w-[46ch] text-[15.5px] leading-relaxed text-paper/60">
                        Custom design, hosting, domain, security and ongoing edits. No hidden charges.
                      </p>
                      <dl className="mt-7 border-y border-paper/10">
                        <div className="flex items-baseline justify-between gap-6 py-4">
                          <dt>
                            <span className="block text-[16px] font-medium">Due today</span>
                            <span className="mt-0.5 block text-[13.5px] text-paper/50">
                              First {PLAN.prepaidMonths} months, prepaid ({PLAN.prepaidMonths} × ${PLAN.monthly})
                            </span>
                          </dt>
                          <dd className="text-[22px] font-medium tracking-[-0.03em]">{cad.format(UPFRONT)}</dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-6 border-t border-paper/10 py-4">
                          <dt>
                            <span className="block text-[16px] font-medium">From month {PLAN.prepaidMonths + 1}</span>
                            <span className="mt-0.5 block text-[13.5px] text-paper/50">Month-to-month, cancel anytime</span>
                          </dt>
                          <dd className="text-[22px] font-medium tracking-[-0.03em]">
                            {cad.format(PLAN.monthly)}
                            <span className="text-[14px] text-paper/50">/mo</span>
                          </dd>
                        </div>
                      </dl>
                    </div>
                  ) : locked ? (
                    <div className="rounded-2xl p-5 ring-1 ring-paper/12">
                      <p className={label}>Amount due</p>
                      <p className="mt-2 text-[clamp(2.6rem,5vw,3.75rem)] font-medium leading-none tracking-[-0.05em]">
                        {cad.format(preset.amount as number)}
                      </p>
                      {(preset.description || preset.reference) && (
                        <dl className="mt-5 space-y-1.5 text-[15px]">
                          {preset.description && (
                            <div className="flex gap-2">
                              <dt className="text-paper/50">For</dt>
                              <dd>{preset.description}</dd>
                            </div>
                          )}
                          {preset.reference && (
                            <div className="flex gap-2">
                              <dt className="text-paper/50">Reference</dt>
                              <dd className="font-mono text-[14px]">{preset.reference}</dd>
                            </div>
                          )}
                        </dl>
                      )}
                      <p className="mt-5 flex items-center gap-2 border-t border-paper/10 pt-4 text-[13.5px] text-paper/50">
                        <Lock className="size-3.5 shrink-0" /> Amount set by Betaweb.{' '}
                        <a
                          href={whatsappLink(`Hi Betaweb! I have a question about my payment of ${cad.format(preset.amount as number)}.`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-paper/80 underline underline-offset-4 hover:text-paper"
                        >
                          Question?
                        </a>
                      </p>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-7">
                      <label className="block">
                        <span className={label}>Amount (CAD)</span>
                        <span className="mt-1 flex items-baseline gap-1 border-b border-paper/20 transition-colors focus-within:border-signal">
                          <span className="text-[34px] font-medium text-paper/40">$</span>
                          <input
                            name="amount"
                            inputMode="decimal"
                            autoComplete="off"
                            placeholder="0.00"
                            value={amount}
                            onChange={(e) => {
                              setAmount(e.target.value)
                              if (status === 'invalid') setStatus('idle')
                            }}
                            aria-invalid={status === 'invalid'}
                            aria-describedby={status === 'invalid' ? 'amount-error' : undefined}
                            className="w-full bg-transparent py-2 text-[40px] font-medium tracking-[-0.04em] text-paper outline-none placeholder:text-paper/25"
                          />
                        </span>
                      </label>
                      <label className="block">
                        <span className={label}>What’s this payment for?</span>
                        <input
                          name="for"
                          maxLength={120}
                          placeholder="e.g. Online store deposit"
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                          className={field}
                        />
                      </label>
                      <label className="block">
                        <span className={label}>
                          Invoice or quote number <span className="normal-case tracking-normal text-paper/30">(optional)</span>
                        </span>
                        <input
                          name="ref"
                          maxLength={60}
                          placeholder="e.g. INV-0042"
                          value={reference}
                          onChange={(e) => setReference(e.target.value)}
                          className={field}
                        />
                      </label>
                    </div>
                  )}

                  {status === 'invalid' && (
                    <p id="amount-error" role="alert" className="mt-4 text-[14.5px] text-signal">
                      Enter an amount between {cad.format(MIN_AMOUNT)} and {cad.format(MAX_AMOUNT)}.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="group mt-8 flex w-full items-center justify-between rounded-full bg-signal py-2 pl-6 pr-2 text-left text-[16px] font-medium text-ink transition-colors hover:bg-[#e2ff73] disabled:cursor-wait disabled:opacity-80"
                  >
                    <span className="flex items-center gap-2.5">
                      <Lock className="size-4 shrink-0" />
                      {loading
                        ? 'Opening secure checkout…'
                        : kind === 'plan'
                          ? `Continue · ${cad.format(UPFRONT)} today`
                          : amountValue !== null
                            ? `Pay ${cad.format(amountValue)} securely`
                            : 'Continue to secure checkout'}
                    </span>
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-signal">
                      {loading ? (
                        <span className="size-4 animate-spin rounded-full border-2 border-signal/30 border-t-signal" />
                      ) : (
                        <Lock className="size-4" />
                      )}
                    </span>
                  </button>

                  {status === 'error' && (
                    <p role="alert" className="mt-5 rounded-xl bg-paper/[0.07] p-4 text-[14.5px] leading-relaxed text-paper/80">
                      Online payments aren’t available right now.{' '}
                      <a
                        href={whatsappLink('Hi Betaweb! I tried to make a payment on your website.')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-signal underline underline-offset-4"
                      >
                        Message us on WhatsApp
                      </a>{' '}
                      and we’ll sort it out with you.
                    </p>
                  )}

                  <p className="mt-5 text-center font-mono text-[11px] uppercase tracking-[0.12em] text-paper/40">
                    Card details are entered on Stripe · Prices in CAD
                  </p>
                </form>
              </div>
            )}
          </Reveal>
        </Container>
      </main>

      <footer className="border-t border-ink/12">
        <Container className="flex flex-wrap items-center justify-between gap-4 py-6 font-mono text-[11px] uppercase tracking-[0.12em] text-ink/50">
          <span>© {new Date().getFullYear()} Betaweb · Built in Canada</span>
          <a href={`mailto:${EMAIL}`} className="normal-case tracking-normal transition-colors hover:text-ink">
            {EMAIL}
          </a>
        </Container>
      </footer>
    </div>
  )
}
