import { Link, useParams } from 'react-router'
import CheckoutNotice from '../components/CheckoutNotice'
import { SetupNote, SetupPrice } from '../components/SetupOffer'
import SignUpButton from '../components/SignUpButton'
import { Check, Container, Logo, TextLink, WhatsApp } from '../components/ui'
import { PLAN_LIST, PLANS, SETUP_FEE, isPlanId, type Plan } from '../lib/plans'
import { DRAFTS, whatsappLink } from '../lib/site'
import NotFound from './NotFound'

function PlanCard({ plan, single }: { plan: Plan; single: boolean }) {
  const features = plan.id === 'premium' ? ['Everything in Basic', ...plan.features] : plan.features
  return (
    <section className="flex flex-col rounded-[28px] bg-bone p-6 sm:p-9">
      <h2 className="text-[24px] font-medium tracking-[-0.035em]">{plan.name} plan</h2>
      <p className="mt-5 flex items-end gap-3">
        <span className="text-[clamp(3.5rem,7vw,5rem)] font-medium leading-[0.8] tracking-[-0.06em]">${plan.monthly}</span>
        <span className="text-[16px] leading-tight">
          a month
          <span className="block text-[14px] text-ink/60">CAD, plus tax</span>
        </span>
      </p>
      <p className="mt-5 text-[16.5px] font-medium">
        <SetupPrice />
      </p>
      <ul className="mt-8 grid gap-3 border-t border-ink/12 pt-6">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-[15.5px]">
            <span className="mt-[3px] grid size-[18px] shrink-0 place-items-center rounded-full bg-ink text-signal">
              <Check className="size-3" />
            </span>
            {f}
          </li>
        ))}
      </ul>
      <div className="mt-8 lg:mt-auto lg:pt-8">
        <SignUpButton plan={plan.id} className="w-full justify-between !py-2 !pl-6 !pr-2 !text-[17px]">
          {single ? 'Continue with free setup' : `Choose ${plan.name}, free setup`}
        </SignUpButton>
        <p className="mt-3 text-[14.5px] leading-relaxed text-ink/65">
          <SetupNote />
        </p>
        <p className="mt-6 text-[15px]">Prefer to pay for setup and have no minimum stay?</p>
        <SignUpButton plan={plan.id} setup="paid" variant="line" className="mt-2 w-full justify-between">
          Pay ${SETUP_FEE} setup instead
        </SignUpButton>
      </div>
    </section>
  )
}

/** Sign-up link to send to customers who are ready to pay: /join/basic, /join/premium, or /join to choose. */
export default function Join() {
  const { plan: id } = useParams()
  if (id !== undefined && !isPlanId(id)) return <NotFound />
  const plan = id ? PLANS[id] : null

  return (
    <div className="min-h-svh pb-20">
      <Container className="flex h-[72px] items-center justify-between gap-4">
        <Link to="/" aria-label="Betaweb home">
          <Logo />
        </Link>
        <TextLink href="/">Visit our site</TextLink>
      </Container>
      <main id="main">
        <Container className={`pt-8 sm:pt-16 ${plan ? 'grid gap-10 lg:grid-cols-12' : ''}`}>
          <div className="lg:col-span-5">
            <h1 className="max-w-[16ch] text-[clamp(2.1rem,4.4vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.04em]">
              {plan ? `Start your ${plan.name} website.` : 'Choose your plan.'}
            </h1>
            <p className="mt-5 max-w-[44ch] text-[17px] leading-[1.6] text-ink/70">
              Choose how you’d like to start, and your preview is live within 3 business days of sending us your details.
            </p>
            {plan && (
              <p className="mt-5 text-[15.5px]">
                <Link to="/join" className="underline underline-offset-4">
                  Compare both plans
                </Link>
              </p>
            )}
          </div>
          <div className={plan ? 'lg:col-span-6 lg:col-start-7' : 'mt-10'}>
            <div className={plan ? '' : 'grid gap-3 lg:grid-cols-2'}>
              {(plan ? [plan] : PLAN_LIST).map((p) => (
                <PlanCard key={p.id} plan={p} single={!!plan} />
              ))}
            </div>
            <p className="mt-5 max-w-[60ch] text-[14.5px] leading-relaxed text-ink/65">
              You enter your card on Stripe’s secure page. Your plan renews each month until you cancel, which you can do online at any
              time.{' '}
              <Link to="/terms" className="underline underline-offset-4 hover:text-ink">
                Read the terms
              </Link>
            </p>
            <a
              href={whatsappLink(DRAFTS.planQuestion)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-[15px] font-medium"
            >
              <WhatsApp className="size-4" /> Ask a question first
            </a>
          </div>
        </Container>
      </main>
      <CheckoutNotice />
    </div>
  )
}
