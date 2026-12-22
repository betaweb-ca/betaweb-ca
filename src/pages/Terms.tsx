import { useEffect } from 'react'
import { Link } from 'react-router'
import { Container, Logo, TextLink } from '../components/ui'
import { EMAIL, PLAN, WHATSAPP_DISPLAY } from '../lib/site'

const sections: [string, string][] = [
  [
    'The plan',
    `The Betaweb Website Plan is $${PLAN.monthly} CAD a month, billed automatically through Stripe starting the day you sign up. Applicable taxes are added where we are required to charge them.`,
  ],
  [
    'What is included',
    'Custom design and build, hosting, SSL security, your domain name, an SEO-ready setup, ongoing edits and updates, and support. Two rounds of design revisions are included. Larger additions, such as an online store or custom software, are quoted separately before any work starts.',
  ],
  [
    'Minimum term',
    `The plan has a minimum term of ${PLAN.minimumMonths} months. If you stop early, the monthly payments remaining in that term are still owed.`,
  ],
  [
    'Cancelling',
    `After the first ${PLAN.minimumMonths} months the plan continues month to month. To cancel, use Stripe’s billing page (linked from our Existing Clients page), email ${EMAIL} or message us on WhatsApp at ${WHATSAPP_DISPLAY}. Cancellation takes effect at the end of the month you have already paid for.`,
  ],
  [
    'Failed payments',
    'If a payment fails, Stripe will retry it and you can update your card from the billing page. We may pause your website or changes while a payment is overdue, after telling you first.',
  ],
  ['Questions', `Email ${EMAIL} or message ${WHATSAPP_DISPLAY}. We reply within one business day.`],
]

export default function Terms() {
  useEffect(() => {
    document.title = 'Plan terms | Betaweb'
  }, [])

  return (
    <div className="min-h-svh pb-24">
      <Container className="flex h-[72px] items-center justify-between gap-4">
        <Link to="/" aria-label="Betaweb home">
          <Logo />
        </Link>
        <TextLink href="/">Back to site</TextLink>
      </Container>
      <main id="main">
        <Container className="pt-16">
          <div className="max-w-[68ch]">
            <h1 className="text-[clamp(2rem,3.6vw,3.125rem)] font-medium leading-[0.95] tracking-[-0.05em]">
              Website Plan <span className="font-serif font-normal italic">terms.</span>
            </h1>
            {sections.map(([title, body]) => (
              <section key={title} className="mt-10 border-t border-ink/15 pt-6">
                <h2 className="text-[22px] font-medium tracking-[-0.03em]">{title}</h2>
                <p className="mt-3 text-[16.5px] leading-[1.65] text-ink/65">{body}</p>
              </section>
            ))}
          </div>
        </Container>
      </main>
    </div>
  )
}
