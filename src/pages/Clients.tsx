import { useEffect } from 'react'
import { Link } from 'react-router'
import { ArrowUpRight, ButtonLink, Container, Logo, StatusDot, TextLink } from '../components/ui'
import { BILLING_PORTAL_URL, DRAFTS, EMAIL, PLAN, whatsappLink } from '../lib/site'

/** Existing Clients page (/clients, alias /pay). Stripe hosts everything that involves money. */
export default function Clients() {
  useEffect(() => {
    document.title = 'Existing Clients | Betaweb'
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex'
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [])

  return (
    <div className="flex min-h-svh flex-col">
      <Container className="flex h-[72px] items-center justify-between gap-4">
        <Link to="/" aria-label="Betaweb home">
          <Logo />
        </Link>
        <TextLink href="/">Back to site</TextLink>
      </Container>

      <main id="main" className="flex-1 py-16 sm:py-24">
        <Container>
          <p className="flex items-center gap-2.5 font-mono text-[11.5px] uppercase tracking-[0.16em] text-ink/60">
            <StatusDot /> Existing clients
          </p>
          <h1 className="mt-6 text-[clamp(2rem,3.6vw,3.125rem)] font-medium leading-[0.93] tracking-[-0.055em]">
            Welcome <span className="font-serif font-normal italic tracking-[-0.02em]">back.</span>
          </h1>

          <div className="mt-12 grid gap-3 lg:grid-cols-2">
            <section className="grain flex flex-col rounded-[28px] bg-ink p-7 text-paper sm:p-10">
              <h2 className="text-[26px] font-medium tracking-[-0.035em]">Manage your billing</h2>
              <p className="mt-4 max-w-[44ch] text-[16px] leading-relaxed text-paper/60">
                Billing is handled by Stripe. The button below takes you to Stripe’s website, where you can update your card, download invoices or cancel your plan. Stripe emails you a sign-in code first.
              </p>
              <div className="mt-8 lg:mt-auto lg:pt-8">
                <ButtonLink href={BILLING_PORTAL_URL} variant="signal" external>
                  Continue to Stripe
                </ButtonLink>
                <p className="mt-4 text-[13.5px] text-paper/50">
                  Opens billing.stripe.com in a new tab. If you cancel in your first {PLAN.minimumMonths} months, your plan
                  and payments continue until those months are complete.{' '}
                  <Link to="/terms" className="underline underline-offset-4 hover:text-paper">
                    See the terms
                  </Link>
                </p>
              </div>
            </section>

            <section className="flex flex-col rounded-[28px] bg-bone p-7 sm:p-10">
              <h2 className="text-[26px] font-medium tracking-[-0.035em]">Invoices and project work</h2>
              <p className="mt-4 max-w-[44ch] text-[16px] leading-relaxed text-ink/65">
                We email you an invoice or payment link from Stripe. Open it to pay securely. Can’t find it? Message us
                and we’ll send it again.
              </p>
              <div className="mt-8 lg:mt-auto lg:pt-8">
                <ButtonLink href={whatsappLink(DRAFTS.invoice)} external>
                  Message us
                </ButtonLink>
              </div>
            </section>
          </div>

          <p className="mt-8 text-[15px] text-ink/65">
            Need a change to your website?{' '}
            <a
              href={whatsappLink(DRAFTS.clientSupport)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink underline underline-offset-4"
            >
              Send us a message
            </a>
          </p>

          <a href="/#pricing" className="mt-10 inline-flex items-center gap-2 text-[15px] font-medium">
            Not on the plan yet? Start at ${PLAN.monthly}/month <ArrowUpRight className="size-3.5" />
          </a>
        </Container>
      </main>

      <footer className="border-t border-ink/12">
        <Container className="flex flex-wrap items-center justify-between gap-4 py-6 font-mono text-[11px] uppercase tracking-[0.12em] text-ink/50">
          <span>© {new Date().getFullYear()} Betaweb · Built in Canada</span>
          <Link to="/terms">Terms</Link>
          <a href={`mailto:${EMAIL}`} className="normal-case tracking-normal">
            {EMAIL}
          </a>
        </Container>
      </footer>
    </div>
  )
}
