import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { PLAN, whatsappLink } from '../lib/site'
import { ButtonLink, Container, Eyebrow, Reveal } from './ui'

type Audience = {
  id: string
  tag: string
  title: string
  hint: string
  pain: ReactNode
  body: string
  facts: [string, string][]
  cta: { label: string; href: string; external?: boolean }
  items: string[]
}

const serif = 'font-serif font-normal italic tracking-[-0.01em]'

const audiences: Audience[] = [
  {
    id: 'small-business',
    tag: `$${PLAN.monthly}/mo plan`,
    title: 'Small businesses',
    hint: 'Your first or next website',
    pain: (
      <>
        A website that looks the part. <span className={serif}>Without the $10K invoice.</span>
      </>
    ),
    body: 'A custom-designed, fast, mobile-first website for your business, then hosted, secured and kept up to date for one simple monthly price. You run the business; we look after the website.',
    facts: [
      ['Price', `$${PLAN.monthly}/month, all-in`],
      ['Launch', 'Typically 2–3 weeks'],
    ],
    cta: { label: 'See the plan', href: '#pricing' },
    items: [
      'Custom design for your brand',
      'Mobile-first, fast-loading build',
      'Hosting, domain & SSL included',
      'Ongoing edits & updates',
      'SEO-ready from day one',
    ],
  },
  {
    id: 'online-stores',
    tag: 'Custom quote',
    title: 'Online stores',
    hint: 'Sell your products online',
    pain: (
      <>
        You’ve got the products. <span className={serif}>Let’s get them selling online.</span>
      </>
    ),
    body: 'Complete e-commerce storefronts with collections, product pages, cart and checkout, designed around your brand. Just like the store we built for Alphanix.',
    facts: [
      ['Price', 'Custom quote, agreed upfront'],
      ['Start', 'Free intro call'],
    ],
    cta: {
      label: 'Talk about your store',
      href: whatsappLink("Hi Betaweb! I'd like to talk about building an online store."),
      external: true,
    },
    items: [
      'Shopify or custom storefronts',
      'Collection & product page design',
      'Cart, checkout & payments',
      'Multi-currency & shipping setup',
      'Launch support & training',
    ],
  },
  {
    id: 'larger-companies',
    tag: 'Custom quote',
    title: 'Larger companies',
    hint: 'Custom builds & software',
    pain: (
      <>
        Bigger scope? <span className={serif}>We build custom software too.</span>
      </>
    ),
    body: 'Web apps, client portals, booking systems and integrations for established businesses, designed and engineered by the same team, with a clear quote before any work starts.',
    facts: [
      ['Price', 'Custom quote, agreed upfront'],
      ['Start', 'Free intro call'],
    ],
    cta: {
      label: 'Talk about a bigger project',
      href: whatsappLink("Hi Betaweb! I'd like to talk about a bigger project."),
      external: true,
    },
    items: [
      'Web apps & client portals',
      'Booking & internal tools',
      'Integrations & automation',
      'Redesigns & platform migrations',
      'Ongoing support & improvements',
    ],
  },
]

const stack = ['React', 'Next.js', 'TypeScript', 'Shopify', 'Tailwind CSS', 'Vercel', 'Stripe', 'Figma']

export default function Services() {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const a = audiences[active]

  const onKey = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const next = (active + (e.key === 'ArrowRight' ? 1 : -1) + audiences.length) % audiences.length
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <section id="services" className="py-24 sm:py-32">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <Eyebrow index="02">Services</Eyebrow>
            <h2 className="mt-6 text-[clamp(2.6rem,6vw,5.75rem)] font-medium leading-[0.95] tracking-[-0.05em]">
              Small business first.{' '}
              <span className="font-serif font-normal italic tracking-[-0.02em]">Big projects welcome.</span>
            </h2>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-4 lg:col-start-9">
            <p className="max-w-[40ch] text-[17px] leading-relaxed text-ink/60">
              Our focus is local and independent businesses. When you’re ready for more, the same team
              builds stores, apps and custom software.
            </p>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <div
            role="tablist"
            aria-label="Who we build for"
            className="mt-12 grid grid-cols-3 gap-1.5 sm:mt-16 sm:gap-2"
            onKeyDown={onKey}
          >
            {audiences.map((au, i) => {
              const on = i === active
              return (
                <button
                  key={au.id}
                  ref={(el) => {
                    tabs.current[i] = el
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${au.id}`}
                  aria-selected={on}
                  aria-controls={`panel-${au.id}`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`group flex flex-col rounded-[14px] border p-3 text-left transition-colors duration-300 sm:rounded-[18px] sm:p-6 ${
                    on ? 'border-ink bg-ink text-paper' : 'border-ink/15 hover:border-ink/40'
                  }`}
                >
                  <span className="hidden items-center justify-between font-mono text-[11.5px] uppercase tracking-[0.14em] sm:flex">
                    <span className="inline-flex items-center gap-2">
                      <span
                        className={`size-1.5 rounded-full transition-colors ${on ? 'bg-signal' : 'bg-ink/30 group-hover:bg-ink/60'}`}
                      />
                      <span className={on ? 'text-signal' : 'text-ink/55'}>{au.tag}</span>
                    </span>
                    <span className={on ? 'text-paper/40' : 'text-ink/35'}>0{i + 1}</span>
                  </span>
                  <span className="text-[14px] font-medium leading-tight tracking-[-0.02em] sm:mt-10 sm:text-[24px] sm:tracking-[-0.035em]">
                    {au.title}
                  </span>
                  <span className={`mt-1 hidden text-[14px] sm:block ${on ? 'text-paper/55' : 'text-ink/50'}`}>{au.hint}</span>
                </button>
              )
            })}
          </div>
        </Reveal>

        <div
          key={a.id}
          role="tabpanel"
          id={`panel-${a.id}`}
          aria-labelledby={`tab-${a.id}`}
          className="mt-10 grid animate-fade-up gap-12 sm:mt-16 lg:grid-cols-12 lg:gap-10"
        >
          <div className="lg:col-span-7">
            <h3 className="max-w-[20ch] text-[clamp(1.9rem,4vw,3.6rem)] font-medium leading-[1.02] tracking-[-0.045em]">
              {a.pain}
            </h3>
            <p className="mt-6 max-w-[52ch] text-[17px] leading-[1.6] text-ink/65 sm:mt-7 sm:text-[18px]">{a.body}</p>
            <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-5 sm:mt-9">
              {a.facts.map(([k, v]) => (
                <div key={k}>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink/45">{k}</dt>
                  <dd className="mt-1.5 text-[17px] font-medium tracking-[-0.02em]">{v}</dd>
                </div>
              ))}
            </dl>
            <ButtonLink href={a.cta.href} external={a.cta.external} className="mt-9 sm:mt-10">
              {a.cta.label}
            </ButtonLink>
          </div>

          <div className="hidden sm:block lg:col-span-4 lg:col-start-9">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink/45">What’s involved</p>
            <ul className="mt-4 border-b border-ink/12">
              {a.items.map((it, i) => (
                <li
                  key={it}
                  className="flex items-baseline justify-between gap-6 border-t border-ink/12 py-[15px] text-[17px] tracking-[-0.015em]"
                >
                  {it}
                  <span className="font-mono text-[11px] text-ink/35">/0{i + 1}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Reveal className="mt-20 hidden flex-wrap items-center gap-x-5 gap-y-3 border-t border-ink/12 pt-8 sm:mt-24 sm:flex">
          <span className="mr-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ink/45">Built with</span>
          {stack.map((s, i) => (
            <span key={s} className="flex items-center gap-5 text-[15px] text-ink/60">
              {s}
              {i < stack.length - 1 && (
                <span aria-hidden className="text-ink/20">
                  /
                </span>
              )}
            </span>
          ))}
        </Reveal>
      </Container>
    </section>
  )
}
