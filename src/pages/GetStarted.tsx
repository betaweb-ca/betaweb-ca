import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router'
import Footer from '../components/Footer'
import Nav from '../components/Nav'
import { SetupNote } from '../components/SetupOffer'
import SignUpButton from '../components/SignUpButton'
import { Check, Container, WhatsApp } from '../components/ui'
import { checkLead, leadSummary, type Lead, type LeadErrors } from '../lib/lead'
import { PLAN_LIST, PLANS, isPlanId } from '../lib/plans'
import { WHATSAPP_DISPLAY, whatsappLink } from '../lib/site'

const steps: [string, string][] = [
  ['Tell us about your business', 'It takes about a minute. You don’t need a card.'],
  ['We call you the same business day', 'One discovery call to explain what we do and hear what you need. No repeat calls, promise.'],
  ['We get to work', 'Once you’re happy to go ahead, you pay your first month and we start your design.'],
]

const inputStyle =
  'mt-2 w-full rounded-xl border border-ink/20 bg-paper px-4 py-3 text-[16px] outline-none transition-colors placeholder:text-ink/40 focus:border-ink aria-invalid:border-[#b3261e]'

function Field({ id, label, optional, error, children }: { id: string; label: string; optional?: boolean; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="text-[15px] font-medium">
        {label} {optional && <span className="font-normal text-ink/55">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[14px] text-[#b3261e]">
          {error}
        </p>
      )}
    </div>
  )
}

export default function GetStarted() {
  const [plan, setPlan] = useState<Lead['plan']>('unsure')
  const [errors, setErrors] = useState<LeadErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  const [lead, setLead] = useState<Lead | null>(null)

  // Read after load: the page is prebuilt without knowing which plan was picked.
  useEffect(() => {
    const picked = new URLSearchParams(window.location.search).get('plan')
    if (isPlanId(picked)) setPlan(picked)
  }, [])

  // The thank-you message replaces the form, so start it from the top.
  useEffect(() => {
    if (status === 'sent') window.scrollTo({ top: 0, behavior: 'instant' })
  }, [status])

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    const checked = checkLead(data)
    setErrors(checked.errors)
    const firstError = Object.keys(checked.errors)[0]
    if (firstError) {
      form.querySelector<HTMLElement>(`[name="${firstError}"]`)?.focus()
      return
    }
    setLead(checked.lead)
    setStatus('sending')
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  const aria = (key: keyof Lead) => ({ 'aria-invalid': !!errors[key], 'aria-describedby': errors[key] ? `${key}-error` : undefined })
  const chosen = lead && lead.plan !== 'unsure' ? PLANS[lead.plan] : null

  return (
    <>
      <Nav />
      <main id="main" className="pb-20 pt-[112px] sm:pb-28 sm:pt-[144px]">
        <Container>
          {status === 'sent' && lead ? (
            <div role="status" className="max-w-[60ch]">
              <span className="grid size-12 place-items-center rounded-full bg-signal">
                <Check className="size-5" />
              </span>
              <h1 className="mt-7 text-[clamp(2.1rem,4.4vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.04em]">
                Thanks, {lead.name.split(' ')[0]}. We’ll call you today.
              </h1>
              <p className="mt-5 text-[17px] leading-[1.6] text-ink/70">
                We’ll ring {lead.phone} to talk about your website. If it’s already past 6 p.m. or the weekend, expect our call
                on the next business day.
              </p>
              <p className="mt-4 text-[17px] leading-[1.6] text-ink/70">
                Rather talk now? Call or message us on WhatsApp at{' '}
                <a href={whatsappLink(`Hi Betaweb! I just filled in your form.\n\n${leadSummary(lead)}`)} target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-4">
                  {WHATSAPP_DISPLAY}
                </a>
                .
              </p>
              {chosen && (
                <div className="mt-10 rounded-[20px] bg-bone p-6 sm:p-7">
                  <h2 className="text-[20px] font-medium tracking-[-0.025em]">Already decided?</h2>
                  <p className="mt-2 text-[16px] leading-relaxed text-ink/70">
                    You can pay your first month now and we’ll start sooner. It’s optional, and we’ll call you either way.
                  </p>
                  <p className="mt-2 text-[14.5px] text-ink/65">
                    <SetupNote />
                  </p>
                  <SignUpButton plan={chosen.id} className="mt-5">
                    Start {chosen.name} · ${chosen.monthly}/month
                  </SignUpButton>
                </div>
              )}
            </div>
          ) : (
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-5">
                <h1 className="max-w-[14ch] text-[clamp(2.1rem,4.4vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.04em]">
                  Tell us about your business.
                </h1>
                <p className="mt-5 max-w-[44ch] text-[17px] leading-[1.6] text-ink/70">
                  We’ll call you the same business day and get your website started. No payment now.
                </p>
                <ol className="mt-10 hidden max-w-[44ch] space-y-6 lg:block">
                  {steps.map(([title, body], i) => (
                    <li key={title} className="flex gap-4">
                      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ink text-[14px] font-medium text-signal">{i + 1}</span>
                      <div>
                        <h2 className="pt-0.5 text-[17px] font-medium tracking-[-0.02em]">{title}</h2>
                        <p className="mt-1 text-[15.5px] leading-relaxed text-ink/65">{body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <form onSubmit={onSubmit} noValidate className="rounded-[24px] bg-bone p-5 sm:p-9 lg:col-span-6 lg:col-start-7">
                <div className="grid gap-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <Field id="name" label="Your name" error={errors.name}>
                      <input id="name" name="name" autoComplete="name" className={inputStyle} {...aria('name')} />
                    </Field>
                    <Field id="phone" label="Phone number" error={errors.phone}>
                      <input id="phone" name="phone" type="tel" autoComplete="tel" className={inputStyle} {...aria('phone')} />
                    </Field>
                    <Field id="businessType" label="Type of business" error={errors.businessType}>
                      <input id="businessType" name="businessType" placeholder="Bakery, plumber, salon…" className={inputStyle} {...aria('businessType')} />
                    </Field>
                    <Field id="businessName" label="Business name" optional>
                      <input id="businessName" name="businessName" autoComplete="organization" className={inputStyle} />
                    </Field>
                  </div>
                  <Field id="goal" label="What do you need the website for?" error={errors.goal}>
                    <textarea id="goal" name="goal" rows={4} placeholder="For example: show my work, get more calls, take bookings" className={`${inputStyle} resize-y`} {...aria('goal')} />
                  </Field>
                  <Field id="email" label="Email" optional error={errors.email}>
                    <input id="email" name="email" type="email" autoComplete="email" className={inputStyle} {...aria('email')} />
                  </Field>
                  <fieldset>
                    <legend className="text-[15px] font-medium">Which plan are you thinking about?</legend>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {[...PLAN_LIST.map((p) => ({ id: p.id as Lead['plan'], label: `${p.name} $${p.monthly}` })), { id: 'unsure' as const, label: 'Not sure yet' }].map((o) => (
                        <label key={o.id} className="cursor-pointer">
                          <input type="radio" name="plan" value={o.id} checked={plan === o.id} onChange={() => setPlan(o.id)} className="peer sr-only" />
                          <span className="inline-block rounded-full border border-ink/25 px-4 py-2 text-[15px] transition-colors hover:border-ink/60 peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink">
                            {o.label}
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <div className="hidden" aria-hidden>
                    <label>
                      Leave this empty
                      <input name="website" tabIndex={-1} autoComplete="off" />
                    </label>
                  </div>

                  <div>
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="w-full rounded-full bg-ink px-6 py-4 text-[17px] font-medium text-paper transition-colors hover:bg-ink-3 disabled:cursor-wait disabled:opacity-80"
                    >
                      {status === 'sending' ? 'Sending…' : 'Call me today'}
                    </button>
                    <p className="mt-4 text-[16px] leading-relaxed">
                      <span className="font-medium">One call, that’s a promise.</span> We call to explain what we do and hear what you
                      need. If it’s not for you, we won’t keep calling.
                    </p>
                    <p className="mt-3 text-[14px] leading-relaxed text-ink/60">
                      We use these details only to talk to you about your website.{' '}
                      <Link to="/privacy" className="underline underline-offset-4 hover:text-ink">
                        Privacy
                      </Link>
                    </p>
                  </div>

                  {status === 'failed' && lead && (
                    <div role="alert" className="rounded-2xl bg-paper p-5">
                      <p className="text-[16px] leading-relaxed">
                        We couldn’t send your form. Your details are ready to go on WhatsApp instead. Send them there and we’ll still call you today.
                      </p>
                      <a
                        href={whatsappLink(`Hi Betaweb! I'd like to get started with a website.\n\n${leadSummary(lead)}`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-2.5 rounded-full bg-signal px-5 py-3 text-[16px] font-medium"
                      >
                        <WhatsApp className="size-4" /> Send on WhatsApp
                      </a>
                    </div>
                  )}
                </div>
              </form>
            </div>
          )}
        </Container>
      </main>
      <section className="grain mx-2 mb-2 rounded-[24px] bg-ink text-paper sm:mx-3 sm:mb-3 sm:rounded-[32px] [&_footer]:mt-0 [&_footer]:border-t-0">
        <Container className="pb-10 pt-6">
          <Footer />
        </Container>
      </section>
    </>
  )
}
