import { INCLUDED, PLAN } from '../lib/site'
import { Container } from './ui'

/** Marquee of everything the plan covers. Replaces a client-logo strip with facts we can stand behind. */
export default function Included() {
  const items = [...INCLUDED, 'No setup fees', 'No surprise invoices']
  return (
    <section aria-label={`Everything included in the $${PLAN.monthly} plan`} className="pb-20 pt-6 sm:pb-28">
      <Container>
        <p className="font-mono text-[11.5px] uppercase tracking-[0.16em] text-ink/50">
          Everything in the ${PLAN.monthly}/month plan
        </p>
      </Container>
      <div className="mask-fade-x group mt-7 overflow-hidden">
        <ul className="flex w-max animate-marquee items-center group-hover:[animation-play-state:paused]">
          {[...items, ...items].map((item, i) => (
            <li
              key={`${item}-${i}`}
              aria-hidden={i >= items.length}
              className="flex shrink-0 items-center gap-8 pr-8 text-[clamp(1.4rem,2.2vw,2rem)] font-medium tracking-[-0.035em] text-ink/80 sm:gap-12 sm:pr-12"
            >
              {item}
              <span aria-hidden className="text-[0.7em] text-ink/25">
                ✦
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
