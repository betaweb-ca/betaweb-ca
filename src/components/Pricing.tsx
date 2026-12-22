import { useEffect, useState } from 'react'
import { startCheckout } from '../lib/checkout'
import { INCLUDED, PLAN, UPFRONT, whatsappLink } from '../lib/site'
import { ArrowUpRight, Check, Container, Eyebrow, Lock, Reveal, StatusDot, WhatsApp } from './ui'

const upfrontCosts: [string, string][] = [
  ['Domain name', 'Registered for a full year'],
  ['Hosting & SSL security', 'Paid annually, upfront'],
  ['Designer & developer', 'Designing and building from week one'],
  ['Your support team', 'Making changes whenever you ask'],
]

type Status = 'idle' | 'loading' | 'error'

export default function Pricing() {
  const [status, setStatus] = useState<Status>('idle')

  // Reset the button if the visitor comes back from Stripe with the browser's back button.
  useEffect(() => {
    const onShow = (e: PageTransitionEvent) => e.persisted && setStatus('idle')
    window.addEventListener('pageshow', onShow)
    return () => window.removeEventListener('pageshow', onShow)
  }, [])

  const onSignUp = async () => {
    setStatus('loading')
    try {
      await startCheckout({ kind: 'plan', returnTo: 'home' })
    } catch {
      setStatus('error')
    }
  }

  const loading = status === 'loading'

  return (
    <section id="pricing" className="py-24 sm:py-32">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow index="05">Pricing</Eyebrow>
            <h2 className="mt-6 text-[clamp(2.6rem,6vw,5.75rem)] font-medium leading-[0.95] tracking-[-0.05em]">
              One plan.{' '}
              <span className="font-serif font-normal italic tracking-[-0.02em]">Everything included.</span>
            </h2>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-4 lg:col-start-9">
            <p className="max-w-[40ch] text-[17px] leading-relaxed text-ink/60">
              No setup fees, no surprise invoices, no “that’ll be extra.” One plan covers your website from the first
              design to every change after.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-3 sm:mt-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <article className="grain flex h-full flex-col rounded-[28px] bg-ink p-6 text-paper sm:p-10">
              <header className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11.5px] uppercase tracking-[0.14em]">
                <span className="text-paper/60">The Website Plan</span>
                <span className="inline-flex items-center gap-2 text-paper/80">
                  <StatusDot /> Taking new clients
                </span>
              </header>

              <p className="mt-10 flex items-end gap-3">
                <span className="text-[clamp(5rem,11vw,9rem)] font-medium leading-[0.8] tracking-[-0.065em]">
                  ${PLAN.monthly}
                </span>
                <span className="pb-1.5">
                  <span className="block text-[20px] tracking-[-0.02em]">/month</span>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-paper/45">
                    {PLAN.currency}
                  </span>
                </span>
              </p>
              <p className="mt-6 max-w-[40ch] text-[17px] leading-relaxed text-paper/65 sm:text-[18px]">
                Everything your website needs, for one simple price. No hidden charges.
              </p>

              <ul className="mt-8 grid gap-x-8 gap-y-3 border-t border-paper/10 pt-8 sm:grid-cols-2">
                {INCLUDED.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15.5px] tracking-[-0.01em]">
                    <span className="mt-[3px] grid size-[18px] shrink-0 place-items-center rounded-full bg-signal text-ink">
                      <Check className="size-3" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 grid overflow-hidden rounded-2xl ring-1 ring-paper/10 sm:grid-cols-2">
                <div className="bg-paper/[0.05] p-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/45">Due today</p>
                  <p className="mt-2 text-[32px] font-medium leading-none tracking-[-0.04em]">${UPFRONT}</p>
                  <p className="mt-2 text-[14px] text-paper/55">
                    Your first {PLAN.prepaidMonths} months, prepaid ({PLAN.prepaidMonths} × ${PLAN.monthly})
                  </p>
                </div>
                <div className="border-t border-paper/10 p-5 sm:border-l sm:border-t-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/45">
                    From month {PLAN.prepaidMonths + 1}
                  </p>
                  <p className="mt-2 text-[32px] font-medium leading-none tracking-[-0.04em]">
                    ${PLAN.monthly}
                    <span className="text-[16px] tracking-normal text-paper/50">/mo</span>
                  </p>
                  <p className="mt-2 text-[14px] text-paper/55">Month-to-month. Cancel anytime.</p>
                </div>
              </div>

              <div className="mt-8 lg:mt-auto lg:pt-8">
                <button
                  type="button"
                  onClick={onSignUp}
                  disabled={loading}
                  className="group flex w-full items-center justify-between rounded-full bg-signal py-2 pl-6 pr-2 text-left text-[16px] font-medium text-ink transition-colors hover:bg-[#e2ff73] disabled:cursor-wait disabled:opacity-80"
                >
                  <span className="flex items-center gap-2.5">
                    <Lock className="size-4 shrink-0" />
                    {loading ? 'Opening secure checkout…' : `Sign up · $${UPFRONT} today`}
                  </span>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-signal">
                    {loading ? (
                      <span className="size-4 animate-spin rounded-full border-2 border-signal/30 border-t-signal" />
                    ) : (
                      <ArrowUpRight className="size-4 transition-transform duration-500 ease-expo group-hover:rotate-45" />
                    )}
                  </span>
                </button>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-paper/40">
                  <span>Secure checkout by Stripe · Prices in CAD</span>
                  <a
                    href={whatsappLink(`Hi Betaweb! I have a question about the $${PLAN.monthly}/month website plan.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-paper/70 transition-colors hover:text-paper"
                  >
                    <WhatsApp className="size-3.5" /> Questions first?
                  </a>
                </div>
                {status === 'error' && (
                  <p role="alert" className="mt-5 rounded-xl bg-paper/[0.07] p-4 text-[14.5px] leading-relaxed text-paper/80">
                    Online sign-up isn’t available right now.{' '}
                    <a
                      href={whatsappLink(`Hi Betaweb! I'd like to sign up for the $${PLAN.monthly}/month website plan.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-signal underline underline-offset-4"
                    >
                      Message us on WhatsApp
                    </a>{' '}
                    and we’ll get you set up.
                  </p>
                )}
              </div>
            </article>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5">
            <aside className="flex h-full flex-col rounded-[28px] bg-bone p-6 sm:p-10">
              <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-ink/55">
                Why a {PLAN.prepaidMonths}-month minimum?
              </p>
              <h3 className="mt-6 text-[clamp(1.75rem,2.6vw,2.4rem)] font-medium leading-[1.05] tracking-[-0.04em]">
                Some costs start{' '}
                <span className="font-serif font-normal italic tracking-[-0.01em]">on day one.</span>
              </h3>
              <p className="mt-5 text-[16.5px] leading-[1.6] text-ink/65">
                Your domain name and hosting are paid for a full year at a time, and a real designer, developer and the
                team that makes your changes start working on your site from day one. The first six months cover those
                upfront costs. That’s how we keep the price at ${PLAN.monthly} a month.
              </p>
              <ul className="mt-7 border-t border-ink/12">
                {upfrontCosts.map(([label, detail]) => (
                  <li key={label} className="flex items-baseline justify-between gap-4 border-b border-ink/12 py-3.5">
                    <span className="text-[16px] font-medium tracking-[-0.015em]">{label}</span>
                    <span className="text-right text-[13.5px] text-ink/55">{detail}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 lg:mt-auto lg:pt-8">
                <div className="flex gap-1.5" aria-label={`Months 1 to 6: $${UPFRONT} prepaid. From month 7: $${PLAN.monthly} per month.`}>
                  <div className="flex-[6] rounded-l-2xl rounded-r-md bg-ink px-4 py-3 text-paper">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-paper/50">Months 1–6</p>
                    <p className="mt-1 text-[15px] font-medium tracking-[-0.01em]">${UPFRONT} prepaid</p>
                  </div>
                  <div className="flex-[4] rounded-l-md rounded-r-2xl bg-signal px-4 py-3 text-ink">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink/55">Month 7 →</p>
                    <p className="mt-1 text-[15px] font-medium tracking-[-0.01em]">${PLAN.monthly}/mo</p>
                  </div>
                </div>
                <p className="mt-3 text-[13.5px] text-ink/55">After six months it’s simply monthly. Stay as long as you like.</p>
              </div>
            </aside>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
