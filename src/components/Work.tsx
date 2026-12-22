import alphanixDesktop from '../assets/work/alphanix-desktop.webp'
import alphanixMobile from '../assets/work/alphanix-mobile.webp'
import ravgunDesktop from '../assets/work/ravgun-desktop.webp'
import ravgunMobile from '../assets/work/ravgun-mobile.webp'
import { PLAN } from '../lib/site'
import { ArrowUpRight, Container, Eyebrow, Lock, Reveal, TextLink } from './ui'
import SignUpButton from './SignUpButton'

type Project = {
  name: string
  url: string
  domain: string
  kind: string
  location: string
  title: string
  body: string
  scope: string[]
  desktop: string
  mobile: string
}

const projects: Project[] = [
  {
    name: 'Alphanix',
    url: 'https://alphanix.ca',
    domain: 'alphanix.ca',
    kind: 'E-commerce · Apparel',
    location: 'Toronto, ON',
    title: 'A complete online store for a Toronto apparel brand.',
    body: 'Premium heavyweight tees, designed in Toronto. We built the full storefront: shop-by-fit collections, best sellers, CAD and USD pricing, and a shopping experience designed for phones first.',
    scope: ['Shopify storefront', 'Brand-led design', 'Mobile-first'],
    desktop: alphanixDesktop,
    mobile: alphanixMobile,
  },
  {
    name: 'RavGun CPA',
    url: 'https://rav-gun-cpa.vercel.app/',
    domain: 'rav-gun-cpa.vercel.app',
    kind: 'Accounting · Professional services',
    location: 'Canada',
    title: 'A CPA firm website that turns tax questions into booked calls.',
    body: 'Big4-trained CPAs serving individuals and businesses across Canada. We designed and built a site that explains six service lines clearly and makes booking a free consultation, or starting a WhatsApp chat, effortless.',
    scope: ['Custom design', 'Next.js on Vercel', 'Booking + WhatsApp'],
    desktop: ravgunDesktop,
    mobile: ravgunMobile,
  },
]

function Showcase({ p }: { p: Project }) {
  return (
    <a
      href={p.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${p.name} at ${p.domain} (opens in a new tab)`}
      className="group relative block"
    >
      <div className="overflow-hidden rounded-[18px] bg-ink-2 shadow-[0_50px_100px_-50px_rgba(0,0,0,0.9)] ring-1 ring-paper/10">
        <div className="flex items-center gap-3 border-b border-paper/[0.08] px-4 py-3">
          <span className="hidden gap-1.5 sm:flex" aria-hidden>
            {[0, 1, 2].map((d) => (
              <span key={d} className="size-2 rounded-full bg-paper/15" />
            ))}
          </span>
          <span className="mx-auto flex min-w-0 items-center gap-2 rounded-full bg-paper/[0.06] px-3 py-1 font-mono text-[11px] text-paper/60">
            <Lock className="size-3 shrink-0" />
            <span className="truncate">{p.domain}</span>
          </span>
          <ArrowUpRight className="size-3.5 shrink-0 text-paper/40 transition-all duration-500 ease-expo group-hover:rotate-45 group-hover:text-signal" />
        </div>
        <div className="aspect-[16/10] overflow-hidden">
          <img
            src={p.desktop}
            alt={`${p.name} website homepage on desktop`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-[1600ms] ease-expo group-hover:scale-[1.025]"
          />
        </div>
      </div>
      <div className="absolute -bottom-10 right-5 hidden w-[19%] min-w-[120px] max-w-[190px] overflow-hidden rounded-[24px] border-[5px] border-ink-3 bg-ink shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)] transition-transform duration-700 ease-expo group-hover:-translate-y-2 sm:block lg:right-8">
        <img
          src={p.mobile}
          alt={`${p.name} website on a phone`}
          loading="lazy"
          className="aspect-[390/844] w-full object-cover object-top"
        />
      </div>
    </a>
  )
}

export default function Work() {
  return (
    <section id="work" className="grain mx-2 rounded-[24px] bg-ink py-20 text-paper sm:mx-3 sm:rounded-[32px] sm:py-28">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow index="01" tone="light">
              Recent work
            </Eyebrow>
            <h2 className="mt-6 text-[clamp(2rem,3.6vw,3.125rem)] font-medium leading-[0.95] tracking-[-0.05em]">
              Real sites.{' '}
              <span className="whitespace-nowrap font-serif font-normal italic tracking-[-0.02em]">Real clients.</span>
            </h2>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-4 lg:col-start-9">
            <p className="max-w-[40ch] text-[17px] leading-relaxed text-paper/60">
              Designed and built in-house, and live right now. Click through and explore them yourself.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 space-y-20 sm:mt-20 sm:space-y-32">
          {projects.map((p, i) => {
            const flip = i % 2 === 1
            return (
              <article key={p.name} className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
                <Reveal className={`lg:col-span-8 ${flip ? 'lg:order-2' : ''}`}>
                  <Showcase p={p} />
                </Reveal>
                <Reveal delay={120} className={`sm:pt-6 lg:col-span-4 lg:pt-0 ${flip ? 'lg:order-1' : ''}`}>
                  <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-paper/45">
                    <span className="text-signal">0{i + 1}</span> · {p.kind}
                  </p>
                  <h3 className="mt-4 text-[clamp(2.2rem,3.6vw,3.25rem)] font-medium leading-none tracking-[-0.05em]">
                    {p.name}
                  </h3>
                  <p className="mt-2 font-mono text-[11.5px] uppercase tracking-[0.14em] text-paper/45">{p.location}</p>
                  <p className="mt-6 text-[clamp(1.2rem,1.6vw,1.45rem)] leading-[1.3] tracking-[-0.025em] text-paper/90">
                    {p.title}
                  </p>
                  <p className="mt-4 hidden text-[16px] leading-[1.6] text-paper/55 sm:block">{p.body}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {p.scope.map((s) => (
                      <li
                        key={s}
                        className="rounded-full border border-paper/15 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-paper/65"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                  <TextLink href={p.url} external className="mt-8 text-paper">
                    Visit {p.domain}
                  </TextLink>
                </Reveal>
              </article>
            )
          })}
        </div>

        <Reveal className="mt-24 flex flex-col items-start justify-between gap-6 rounded-[24px] border border-paper/12 p-7 sm:mt-32 sm:flex-row sm:items-center sm:p-9">
          <div>
            <p className="text-[clamp(1.6rem,2.6vw,2.25rem)] font-medium leading-tight tracking-[-0.04em]">
              Your business could be <span className="font-serif font-normal italic tracking-[-0.01em]">next.</span>
            </p>
            <p className="mt-2 text-[15.5px] text-paper/55">
              Custom design, hosting and edits. ${PLAN.monthly} a month, everything included.
            </p>
          </div>
          <SignUpButton variant="signal" className="shrink-0">
            Sign up · ${PLAN.monthly}/month
          </SignUpButton>
        </Reveal>
      </Container>
    </section>
  )
}
