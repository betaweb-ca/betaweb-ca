import { useState } from 'react'
import { DRAFTS, EMAIL, PLAN, whatsappLink } from '../lib/site'
import { Container, Eyebrow, Plus, Reveal } from './ui'

const faqs = [
  {
    q: `What does $${PLAN.monthly} a month include?`,
    a: 'Everything your website needs: a custom design, the build, hosting, SSL security, your domain name, ongoing edits and updates, an SEO-ready setup and real human support. No setup fees and no hidden charges.',
  },
  {
    q: `Why is there a ${PLAN.minimumMonths}-month minimum?`,
    a: `Your domain and hosting are paid for a year at a time, and a designer, developer and support team start working on your site from day one. A ${PLAN.minimumMonths}-month minimum lets us spread those costs out, so there is nothing big to pay upfront. If you cancel during that time, your plan runs until the ${PLAN.minimumMonths} months are complete. There is no exit fee.`,
  },
  {
    q: 'What happens after the first 6 months?',
    a: `Your plan continues at $${PLAN.monthly} a month, billed automatically, and you can cancel anytime.`,
  },
  {
    q: 'How long until my website is live?',
    a: 'Most websites launch within 2–3 weeks of our discovery call. If your project needs more time, we’ll tell you on the call.',
  },
  {
    q: 'Can I request changes later?',
    a: 'Yes. Small edits and updates are part of your plan; just message us on WhatsApp. Bigger additions, like an online store, are quoted separately so you always know the price first.',
  },
  {
    q: 'What if I don’t have content or photos yet?',
    a: 'No problem. We’ll help you shape your content and find stock imagery that fits your brand.',
  },
  {
    q: 'Do you take on bigger projects?',
    a: 'Yes. We build online stores, web apps and custom software for larger businesses, like the Shopify store we built for Alphanix. Those are quoted per project after a free intro call.',
  },
  {
    q: 'How do I pay?',
    a: `Securely through Stripe. The plan is $${PLAN.monthly} a month, starting the day you sign up. For custom work we send you an invoice or payment link. All prices are in Canadian dollars.`,
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="pb-24 sm:pb-32">
      <Container className="grid gap-12 border-t border-ink/15 pt-20 sm:pt-28 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <Reveal className="lg:sticky lg:top-32">
            <Eyebrow index="06">FAQ</Eyebrow>
            <h2 className="mt-6 text-[clamp(2rem,3.6vw,3.125rem)] font-medium leading-[0.95] tracking-[-0.05em]">
              Straight <span className="font-serif font-normal italic tracking-[-0.02em]">answers.</span>
            </h2>
            <p className="mt-6 max-w-[34ch] text-[17px] leading-relaxed text-ink/60">
              Something we didn’t cover?{' '}
              <a
                href={whatsappLink(DRAFTS.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
              >
                Message us on WhatsApp
              </a>{' '}
              or email{' '}
              <a href={`mailto:${EMAIL}`} className="text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
                {EMAIL}
              </a>
              . A real person replies within one business day.
            </p>
          </Reveal>
        </div>

        <Reveal delay={100} className="lg:col-span-7 lg:col-start-6">
          <ul className="border-b border-ink/15">
            {faqs.map((f, i) => {
              const isOpen = open === i
              return (
                <li key={f.q} className="border-t border-ink/15">
                  <h3>
                    <button
                      type="button"
                      id={`faq-q-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-a-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="group flex w-full items-center justify-between gap-6 py-6 text-left text-[clamp(1.15rem,1.7vw,1.45rem)] font-medium tracking-[-0.03em] sm:py-7"
                    >
                      {f.q}
                      <span
                        className={`grid size-9 shrink-0 place-items-center rounded-full border transition-all duration-500 ease-expo ${
                          isOpen ? 'rotate-45 border-ink bg-ink text-signal' : 'border-ink/20 group-hover:border-ink/50'
                        }`}
                      >
                        <Plus className="size-3.5" />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-a-${i}`}
                    role="region"
                    aria-labelledby={`faq-q-${i}`}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows] duration-500 ease-expo ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[62ch] pb-7 pr-12 text-[16.5px] leading-[1.65] text-ink/65">{f.a}</p>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </Container>
    </section>
  )
}
