import alphanixMobile from '../assets/work/alphanix-mobile.webp'
import ravgunDesktop from '../assets/work/ravgun-desktop.webp'
import { FROM_PRICE } from '../lib/plans'
import { ButtonLink, Container, Reveal, StatusDot, TextLink } from './ui'

const facts = [
  { k: `$${FROM_PRICE}/mo`, v: 'Hosting, domain and small changes included, plus tax' },
  { k: '$0', v: 'To design and build your website' },
  { k: '3 days', v: 'From your sign-up and details to your preview (business days)' },
  { k: 'Same day', v: 'We call you the business day you get in touch' },
]

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-[72px] sm:pt-[136px]">
      <Container>
        <Reveal className="hidden items-center justify-between gap-x-8 sm:flex border-b border-ink/15 pb-4 font-mono text-[11.5px] uppercase tracking-[0.16em] text-ink/55">
          <span className="inline-flex items-center gap-2.5 text-ink">
            <StatusDot /> Taking new clients
          </span>
          <span className="hidden md:inline">Websites for small businesses</span>
          <span className="hidden sm:inline">Built in Canada</span>
        </Reveal>

        <div className="grid gap-12 pt-10 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pt-16">
          <Reveal delay={80} className="lg:col-span-6">
            <h1 className="max-w-[18ch] text-[clamp(2.1rem,10.6vw,2.5rem)] sm:text-[clamp(2.5rem,4.4vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.035em]">
              Your business website, <span className="whitespace-nowrap">built free.</span>
            </h1>
            <p className="mt-5 max-w-[46ch] text-[17px] sm:mt-6 leading-[1.6] text-ink/70">
              We design it, build it and look after it. Your domain and hosting are included, so there’s one company to call for everything.
            </p>
            <p className="mt-5 text-[19px] font-medium leading-snug tracking-[-0.02em]">
              From ${FROM_PRICE} a month plus tax. <span className="whitespace-nowrap">Cancel any time.</span>
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <ButtonLink href="/get-started" className="max-sm:w-full max-sm:justify-between max-sm:py-2 max-sm:pl-6 max-sm:pr-2 max-sm:text-[17px]">
                Get started
              </ButtonLink>
              <TextLink href="/#pricing" className="max-sm:hidden">
                See the plans
              </TextLink>
            </div>
            <p className="mt-6 hidden text-[14.5px] text-ink/55 sm:block">
              Bigger project?{' '}
              <a href="#services" className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink">
                We build online stores and custom software too.
              </a>
            </p>
          </Reveal>

          <a href="#work" aria-label="See our work" className="group relative -mt-2 block pb-8 lg:col-span-6 lg:mt-0">
            <img
              src={ravgunDesktop}
              alt="RavGun CPA website on a computer"
              className="aspect-[16/10] w-[90%] rounded-[14px] object-cover object-top shadow-[0_24px_48px_-24px_rgba(14,14,12,0.5)]"
            />
            <img
              src={alphanixMobile}
              alt="Alphanix online store on a phone"
              className="absolute bottom-0 right-0 aspect-[390/760] w-[27%] rounded-[16px] border-[3px] border-paper object-cover object-top shadow-[0_20px_40px_-16px_rgba(14,14,12,0.6)]"
            />
          </a>

        </div>

        <dl className="mt-10 border-t border-ink/15 sm:mt-16 sm:grid sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {facts.map((f, i) => (
            <div
              key={f.k}
              className={`items-baseline justify-between gap-6 border-ink/15 py-4 max-sm:border-b sm:block sm:py-8 sm:pr-4 ${
                i === 0 ? 'hidden' : 'flex'
              } ${i % 2 === 1 ? 'sm:border-l sm:pl-6' : ''} ${i > 0 ? 'lg:border-l lg:pl-6' : ''} ${
                i > 1 ? 'sm:border-t lg:border-t-0' : ''
              }`}
            >
              <dt className="text-[15px] leading-snug text-ink/65 sm:hidden">{f.v}</dt>
              <dd className="shrink-0">
                <span className="block text-[20px] font-medium leading-none tracking-[-0.03em] sm:text-[clamp(1.9rem,3.4vw,3.1rem)] sm:tracking-[-0.045em]">
                  {f.k}
                </span>
                <span className="mt-3 hidden max-w-[24ch] text-[14px] leading-snug text-ink/55 sm:block">{f.v}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}
