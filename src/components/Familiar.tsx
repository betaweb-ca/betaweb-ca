import { FROM_PRICE } from '../lib/plans'
import { ButtonLink, Container, Reveal } from './ui'

const problems: { problem: string; answer: string }[] = [
  {
    problem: 'You asked for a simple website and got a quote for thousands.',
    answer: `We build it free. Then it’s from $${FROM_PRICE} a month plus tax, with your domain and hosting included.`,
  },
  {
    problem: 'You tried a website builder, and it’s still half finished.',
    answer: 'We build it for you. You tell us about the business and tell us what to change.',
  },
  {
    problem: 'The person who made your site stopped replying.',
    answer: 'Message us on WhatsApp. A real person replies within one business day.',
  },
  {
    problem: 'Your hours are wrong online, and fixing them costs extra.',
    answer: 'Send us the new hours. Small changes are part of every plan.',
  },
]

export default function Familiar() {
  return (
    <section id="familiar" className="pt-16 sm:pt-32">
      <Container>
        <Reveal>
          <h2 className="max-w-[20ch] text-[clamp(2rem,3.6vw,3.125rem)] font-medium leading-[1.05] tracking-[-0.035em]">
            Sound familiar?
          </h2>
        </Reveal>
        <Reveal delay={100} className="mt-10 sm:mt-14">
          <ul className="swipe sm:border-b sm:border-ink/15">
            {problems.map((p) => (
              <li key={p.problem} className="grid content-start gap-3 max-sm:rounded-[24px] max-sm:bg-bone max-sm:p-6 sm:border-t sm:border-ink/15 sm:py-8 lg:grid-cols-12 lg:gap-10">
                <h3 className="max-w-[30ch] text-[clamp(1.3rem,2vw,1.65rem)] font-medium leading-[1.2] tracking-[-0.03em] lg:col-span-6">
                  {p.problem}
                </h3>
                <p className="max-w-[46ch] text-[17px] leading-relaxed text-ink/65 lg:col-span-5 lg:col-start-8">{p.answer}</p>
              </li>
            ))}
          </ul>
          <ButtonLink href="/get-started" className="mt-9">
            Tell us what you need
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  )
}
