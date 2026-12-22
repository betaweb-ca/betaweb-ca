import { useState, type FormEvent } from 'react'
import { DRAFTS, EMAIL, PLAN, WHATSAPP_DISPLAY, whatsappLink } from '../lib/site'
import { Container, Eyebrow, Logo, Reveal, SmartLink, StatusDot, WhatsApp } from './ui'

const needs = ['A new website', 'A redesign', 'An online store', 'A bigger project', 'Just a question']

const footerLinks = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
  { href: '/clients', label: 'Existing Clients' },
  { href: '/terms', label: 'Terms' },
]

const field =
  'w-full border-b border-paper/20 bg-transparent py-3 text-[17px] tracking-[-0.01em] text-paper outline-none transition-colors placeholder:text-paper/30 focus:border-signal'
const label = 'font-mono text-[11px] uppercase tracking-[0.14em] text-paper/50'

export default function Contact() {
  const [need, setNeed] = useState(needs[0])
  const [sent, setSent] = useState(false)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') || '').trim()
    const business = String(data.get('business') || '').trim()
    const message = String(data.get('message') || '').trim()
    const text = `Hi Betaweb! I'm ${name}${business ? ` from ${business}` : ''}, writing from your website.\n\nI need help with: ${need}\n\nDetails: ${message}\n\nLooking forward to hearing from you.`
    const url = whatsappLink(text)
    const win = window.open(url, '_blank')
    if (win) win.opener = null
    else window.location.href = url
    setSent(true)
  }

  return (
    <section id="contact" className="grain mx-2 mb-2 rounded-[24px] bg-ink text-paper sm:mx-3 sm:mb-3 sm:rounded-[32px]">
      <Container className="pb-10 pt-20 sm:pt-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <Reveal>
              <Eyebrow index="07" tone="light">
                Contact
              </Eyebrow>
              <h2 className="mt-6 text-[clamp(2.7rem,6.4vw,6.25rem)] font-medium leading-[0.93] tracking-[-0.055em]">
                Bring us the problem.{' '}
                <span className="font-serif font-normal italic tracking-[-0.02em]">
                  We’ll bring the plan.
                  <span aria-hidden className="ml-2 inline-block h-[0.62em] w-[0.3em] animate-blink bg-signal" />
                </span>
              </h2>
              <p className="mt-8 max-w-[42ch] text-[17px] leading-relaxed text-paper/60">
                Tell us about your business and what you need. It goes straight to our WhatsApp, and a real person
                replies within one business day.
              </p>
            </Reveal>

            <Reveal delay={120}>
              <dl className="mt-12 grid max-w-[520px] grid-cols-2 border-t border-paper/12">
                <div className="col-span-2 border-b border-paper/12 py-5">
                  <dt className={label}>WhatsApp</dt>
                  <dd className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-3">
                    <a
                      href={whatsappLink(DRAFTS.general)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[clamp(1.5rem,2.4vw,2rem)] font-medium tracking-[-0.035em] transition-colors hover:text-signal"
                    >
                      {WHATSAPP_DISPLAY}
                    </a>
                  </dd>
                </div>
                <div className="col-span-2 border-b border-paper/12 py-5">
                  <dt className={label}>Email</dt>
                  <dd className="mt-2">
                    <a href={`mailto:${EMAIL}`} className="text-[17px] transition-colors hover:text-signal">
                      {EMAIL}
                    </a>
                  </dd>
                </div>
                <div className="py-5 pr-4">
                  <dt className={label}>Response</dt>
                  <dd className="mt-2 text-[16px]">Within 1 business day</dd>
                </div>
                <div className="border-l border-paper/12 py-5 pl-5">
                  <dt className={label}>Availability</dt>
                  <dd className="mt-2 flex items-center gap-2.5 text-[16px]">
                    <StatusDot /> Taking new clients
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <Reveal delay={160} className="lg:col-span-6 lg:col-start-7 xl:col-span-5 xl:col-start-8">
            <div className="rounded-[24px] bg-ink-2 p-6 ring-1 ring-paper/[0.08] sm:p-9">
              {sent ? (
                <div className="flex min-h-[420px] flex-col justify-center" role="status">
                  <span className="grid size-12 place-items-center rounded-full bg-signal text-ink">
                    <WhatsApp className="size-5" />
                  </span>
                  <h3 className="mt-8 text-[34px] font-medium leading-[1.05] tracking-[-0.04em]">
                    Almost there. <span className="font-serif font-normal italic">Hit send.</span>
                  </h3>
                  <p className="mt-4 max-w-[38ch] text-[16px] leading-relaxed text-paper/60">
                    WhatsApp should be open with your message ready to go. Nothing opened? Message us at{' '}
                    <a href={whatsappLink(DRAFTS.general)} target="_blank" rel="noopener noreferrer" className="text-signal underline underline-offset-4">
                      {WHATSAPP_DISPLAY}
                    </a>{' '}
                    or email {EMAIL}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-8 self-start font-mono text-[11.5px] uppercase tracking-[0.12em] text-paper/60 underline decoration-paper/30 underline-offset-4 hover:text-paper"
                  >
                    Edit message
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="flex flex-col gap-7">
                  <fieldset>
                    <legend className={label}>I need help with</legend>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {needs.map((n) => (
                        <label key={n} className="cursor-pointer">
                          <input
                            type="radio"
                            name="need"
                            value={n}
                            checked={need === n}
                            onChange={() => setNeed(n)}
                            className="peer sr-only"
                          />
                          <span className="inline-block rounded-full border border-paper/20 px-4 py-2 text-[14px] text-paper/75 transition-colors hover:border-paper/45 peer-checked:border-signal peer-checked:bg-signal peer-checked:text-ink peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-paper">
                            {n}
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className="grid gap-7 sm:grid-cols-2 sm:gap-6">
                    <label className="block">
                      <span className={label}>Your name</span>
                      <input name="name" required autoComplete="name" placeholder="Jane Doe" className={field} />
                    </label>
                    <label className="block">
                      <span className={label}>
                        Business <span className="normal-case tracking-normal text-paper/30">(optional)</span>
                      </span>
                      <input name="business" autoComplete="organization" placeholder="Jane’s Bakery" className={field} />
                    </label>
                  </div>
                  <label className="block">
                    <span className={label}>Tell us about it</span>
                    <textarea
                      name="message"
                      required
                      rows={4}
                      placeholder="What does your business do, and what do you need from your website?"
                      className={`${field} resize-none`}
                    />
                  </label>

                  <button
                    type="submit"
                    className="group mt-2 flex items-center justify-between rounded-full bg-signal py-2 pl-6 pr-2 text-[16px] font-medium text-ink transition-colors hover:bg-[#e2ff73]"
                  >
                    Send on WhatsApp
                    <span className="grid size-10 place-items-center rounded-full bg-ink text-signal">
                      <WhatsApp className="size-[18px] transition-transform duration-500 ease-expo group-hover:scale-110" />
                    </span>
                  </button>
                  <p className="-mt-2 text-center font-mono text-[11px] uppercase tracking-[0.12em] text-paper/35">
                    Opens WhatsApp with your message ready to send
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>

        <footer className="mt-24 border-t border-paper/12 pt-10 sm:mt-32">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Logo tone="light" />
              <p className="mt-5 max-w-[36ch] text-[15px] leading-relaxed text-paper/50">
                Premium websites for small businesses at ${PLAN.monthly} a month, and custom software for bigger ones.
                Built in Canada.
              </p>
            </div>
            <nav aria-label="Footer" className="hidden sm:block lg:col-span-3 lg:col-start-7">
              <p className={label}>Studio</p>
              <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
                {footerLinks.map((l) => (
                  <li key={l.href}>
                    <SmartLink href={l.href} className="text-[15px] text-paper/70 transition-colors hover:text-paper">
                      {l.label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="lg:col-span-3 lg:col-start-10">
              <p className={label}>Contact</p>
              <ul className="mt-4 space-y-2.5 text-[15px] text-paper/70">
                <li>
                  <a href={whatsappLink(DRAFTS.general)} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-paper">
                    WhatsApp {WHATSAPP_DISPLAY}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${EMAIL}`} className="transition-colors hover:text-paper">
                    {EMAIL}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <p
            aria-hidden
            className="mt-16 select-none whitespace-nowrap text-center text-[clamp(4.5rem,21.5vw,19.5rem)] font-semibold leading-[0.78] tracking-[-0.075em] text-paper/[0.06] sm:mt-20"
          >
            betaweb
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-paper/12 pt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-paper/40">
            <span>© {new Date().getFullYear()} Betaweb · Built in Canada</span>
            <span className="hidden items-center gap-2.5 sm:inline-flex">
              <StatusDot /> Taking new clients
            </span>
            <a href="#top" className="transition-colors hover:text-paper">
              Back to top ↑
            </a>
          </div>
        </footer>
      </Container>
    </section>
  )
}
