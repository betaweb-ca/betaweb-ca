import { Link } from 'react-router'
import { FROM_PRICE } from '../lib/plans'
import { ButtonLink, Container, Reveal } from './ui'

// Prices published by Canadian web companies, December 2026. The sources are in the cost article:
// src/content/posts.tsx, small-business-website-cost-canada. Update both together.
// Every card leads with prices as they are charged, so they compare fairly. No yearly totals.
const rows: { who: string; price: string; terms: string; covers: string; us?: boolean }[] = [
  {
    who: 'Other agencies',
    price: '$3,000 to $7,000',
    terms: 'to start, then $70 to $200 a month',
    covers: 'hosting and upkeep only',
  },
  {
    who: 'Betaweb Basic',
    price: `$${FROM_PRICE}`,
    terms: 'a month, $0 to start, cancel any time',
    covers: 'website, hosting, domain and minor changes',
    us: true,
  },
]

export default function Value() {
  return (
    <section id="value" className="py-14 sm:py-28">
      <Container>
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="max-w-[20ch] text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.04em] lg:col-span-8">
            Others charge up to $200 a month for upkeep. We include the whole website for ${FROM_PRICE}.
          </h2>
          <p className="max-w-[40ch] text-[17px] leading-relaxed text-ink/65 lg:col-span-4">
            Small businesses shouldn’t pay thousands to get online, then pay again every month to stay there.
          </p>
        </Reveal>

        <Reveal delay={100} className="mt-8 sm:mt-12">
          <ul className="grid gap-3 sm:grid-cols-2">
            {rows.map((r) => (
              <li key={r.who} className={`rounded-[24px] p-5 sm:p-8 ${r.us ? 'bg-signal' : 'bg-bone'}`}>
                <h3 className="text-[19px] font-medium tracking-[-0.025em]">{r.who}</h3>
                <p className="mt-3 text-[clamp(1.75rem,2.7vw,2.4rem)] font-medium leading-none tracking-[-0.045em] sm:mt-6">{r.price}</p>
                <p className={`mt-2 text-[15px] ${r.us ? 'text-ink/75' : 'text-ink/60'}`}>{r.terms}</p>
                <p className="mt-4 border-t border-ink/15 pt-4 text-[15.5px] leading-snug sm:mt-7">
                  <span className={r.us ? 'text-ink/75' : 'text-ink/60'}>Monthly fee covers</span> {r.covers}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
          <p className="max-w-[62ch] text-[14px] leading-relaxed text-ink/60">
            Before tax, for sites of up to 5 pages; Betaweb Basic covers up to 3. Based on prices Canadian web companies
            published in December 2026.{' '}
            <Link to="/blog/small-business-website-cost-canada" className="underline underline-offset-4 hover:text-ink">
              See the sources
            </Link>
          </p>
          <ButtonLink href="/get-started">Get started today</ButtonLink>
        </div>
      </Container>
    </section>
  )
}
