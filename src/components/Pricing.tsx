import { Link } from 'react-router'
import { PLAN_LIST, PLANS } from '../lib/plans'
import { DRAFTS, whatsappLink } from '../lib/site'
import { ButtonLink, Check, Container, Eyebrow, Reveal, WhatsApp } from './ui'

const keeps: [string, string][] = [
  ['Your domain', 'Registered for your business. We transfer it to you when you ask, once your account is paid up.'],
  ['Your content', 'Your logo, words and photos are always yours. Ask for a copy within 30 days of leaving.'],
  ['Your mailbox', 'On Premium, we hand over the email account or help you export your messages.'],
  ['The website itself', 'The design and code stay with us and the site goes offline, unless you ask for a buyout quote.'],
]

const catches: [string, string][] = [
  ['You rent the website', 'We skip the big upfront bill, so the design and code stay ours. If you cancel, the site goes offline.'],
  ['The plans are small on purpose', `${PLANS.basic.name} is up to ${PLANS.basic.pages} pages and ${PLANS.premium.name} is up to ${PLANS.premium.pages}. That suits most local businesses.`],
  ['Bigger extras cost more', 'New pages, new features and redesigns get a quote first. You decide before we start.'],
  ['We have to keep earning it', 'You can leave any month, so we only do well if your website keeps working for you.'],
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 sm:py-32">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow>Pricing</Eyebrow>
            <h2 className="mt-3 text-[clamp(2rem,3.6vw,3.125rem)] font-medium leading-[1.05] tracking-[-0.035em]">
              A whole website, all in.
            </h2>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-4 lg:col-start-9">
            <p className="max-w-[40ch] text-[17px] leading-relaxed text-ink/60">
              Hosting isn’t extra. Neither is your domain or a small change. One monthly price, no setup fee and no minimum term.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-3 sm:mt-16 lg:grid-cols-2">
          {PLAN_LIST.map((plan, i) => {
            const dark = plan.id === 'premium'
            return (
              <Reveal key={plan.id} delay={i * 120}>
                <article
                  className={`flex h-full flex-col rounded-[28px] p-6 sm:p-10 ${dark ? 'grain bg-ink text-paper' : 'bg-bone'}`}
                >
                  <h3 className="text-[26px] font-medium tracking-[-0.035em]">{plan.name}</h3>
                  <p className={`mt-3 max-w-[40ch] text-[16.5px] leading-relaxed ${dark ? 'text-paper/65' : 'text-ink/65'}`}>
                    {plan.summary}
                  </p>
                  <p className="mt-8 flex items-end gap-3">
                    <span className="text-[clamp(4rem,8vw,6.5rem)] font-medium leading-[0.8] tracking-[-0.065em]">
                      ${plan.monthly}
                    </span>
                    <span className="text-[17px] leading-tight tracking-[-0.02em]">
                      a month
                      <span className={`block text-[14px] ${dark ? 'text-paper/55' : 'text-ink/60'}`}>CAD, plus tax</span>
                    </span>
                  </p>

                  <div className={`mt-9 border-t pt-7 ${dark ? 'border-paper/12' : 'border-ink/12'}`}>
                    {dark && <p className="mb-4 text-[15.5px] font-medium">Everything in {PLANS.basic.name}, plus:</p>}
                    <ul className="grid gap-3">
                      {plan.features.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-[15.5px] tracking-[-0.01em]">
                          <span
                            className={`mt-[3px] grid size-[18px] shrink-0 place-items-center rounded-full ${dark ? 'bg-signal text-ink' : 'bg-ink text-signal'}`}
                          >
                            <Check className="size-3" />
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-9 lg:mt-auto lg:pt-9">
                    <ButtonLink
                      href={`/get-started?plan=${plan.id}`}
                      variant={dark ? 'signal' : 'ink'}
                      className="w-full justify-between !py-2 !pl-6 !pr-2 !text-[16px]"
                    >
                      Get started with {plan.name}
                    </ButtonLink>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-[14.5px] text-ink/65">
          <p>
            Tell us about your business and we’ll call you today. You pay only when you’re ready to go ahead.{' '}
            <Link to="/terms" className="underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
              Terms
            </Link>
          </p>
          <a
            href={whatsappLink(DRAFTS.planQuestion)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-medium text-ink"
          >
            <WhatsApp className="size-4" /> Ask a question first
          </a>
        </div>

        <Reveal className="mt-20 grid gap-8 border-t border-ink/15 pt-12 sm:mt-24 lg:grid-cols-12">
          <h3 className="max-w-[16ch] text-[clamp(1.75rem,2.6vw,2.4rem)] font-medium leading-[1.05] tracking-[-0.04em] lg:col-span-4">
            What’s the catch? <span className="whitespace-nowrap">Here it is.</span>
          </h3>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8">
            {catches.map(([k, v]) => (
              <div key={k}>
                <dt className="text-[17px] font-medium tracking-[-0.02em]">{k}</dt>
                <dd className="mt-2 max-w-[44ch] text-[15.5px] leading-relaxed text-ink/65">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal className="mt-14 grid gap-8 border-t border-ink/15 pt-12 lg:grid-cols-12">
          <h3 className="max-w-[16ch] text-[clamp(1.75rem,2.6vw,2.4rem)] font-medium leading-[1.05] tracking-[-0.04em] lg:col-span-4">
            What you keep if you leave
          </h3>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8">
            {keeps.map(([k, v]) => (
              <div key={k}>
                <dt className="text-[17px] font-medium tracking-[-0.02em]">{k}</dt>
                <dd className="mt-2 max-w-[44ch] text-[15.5px] leading-relaxed text-ink/65">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  )
}
