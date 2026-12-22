import { Link } from 'react-router'
import { PLAN } from '../lib/site'
import ReleaseCard from './ReleaseCard'
import { Container, Reveal, StatusDot, TextLink } from './ui'
import SignUpButton from './SignUpButton'

const facts = [
  { k: `$${PLAN.monthly}/mo`, v: 'Design, hosting, domain and edits included' },
  { k: '$0', v: 'Hidden charges. Ever.' },
  { k: '2–3 wks', v: 'Typical time from first call to live' },
  { k: '1 day', v: 'Reply time on every message' },
]

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-[104px] sm:pt-[136px]">
      <Container>
        <Reveal className="flex items-center justify-between gap-x-8 border-b border-ink/15 pb-4 font-mono text-[11.5px] uppercase tracking-[0.16em] text-ink/55">
          <span className="inline-flex items-center gap-2.5 text-ink">
            <StatusDot /> Taking new clients
          </span>
          <span className="hidden md:inline">Websites for small businesses</span>
          <span className="hidden sm:inline">Built in Canada</span>
        </Reveal>

        <div className="grid gap-12 pt-10 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pt-16">
          <Reveal delay={80} className="lg:col-span-6">
            <h1 className="max-w-[16ch] text-[clamp(2.25rem,4.4vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.035em]">
              Premium websites for <span className="whitespace-nowrap">${PLAN.monthly} a month.</span>
            </h1>
            <p className="mt-6 max-w-[46ch] text-[17px] leading-[1.6] text-ink/70">
              Betaweb designs, builds, hosts and looks after custom websites for small businesses. Your domain,
              hosting, security and ongoing changes are all included. No hidden charges, ever.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <SignUpButton>Sign up · ${PLAN.monthly}/month</SignUpButton>
              <TextLink href="#work">See our work</TextLink>
            </div>
            <p className="mt-4 text-[14.5px] text-ink/65">
              {PLAN.minimumMonths}-month minimum, billed monthly.{' '}
              <Link to="/terms" className="underline decoration-ink/25 underline-offset-4 hover:decoration-ink">
                See the terms
              </Link>
            </p>
            <p className="mt-6 hidden text-[14.5px] text-ink/55 sm:block">
              Bigger project?{' '}
              <a href="#services" className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink">
                We build online stores and custom software too.
              </a>
            </p>
          </Reveal>

          <Reveal delay={200} className="hidden md:block lg:col-span-5 lg:col-start-8">
            <ReleaseCard />
          </Reveal>
        </div>

        <dl className="mt-8 grid grid-cols-2 border-t border-ink/15 sm:mt-16 lg:mt-24 lg:grid-cols-4">
          {facts.map((f, i) => (
            <Reveal
              key={f.k}
              delay={i * 80}
              className={`py-6 pr-4 sm:py-8 ${i % 2 === 1 ? 'border-l border-ink/15 pl-4 sm:pl-6' : ''} ${
                i > 0 ? 'lg:border-l lg:border-ink/15 lg:pl-6' : ''
              } ${i > 1 ? 'border-t border-ink/15 lg:border-t-0' : ''}`}
            >
              <dt className="sr-only">{f.v}</dt>
              <dd>
                <span className="block text-[clamp(1.9rem,3.4vw,3.1rem)] font-medium leading-none tracking-[-0.045em]">
                  {f.k}
                </span>
                <span className="mt-3 block max-w-[24ch] text-[13.5px] leading-snug text-ink/55 sm:text-[14px]">{f.v}</span>
              </dd>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  )
}
