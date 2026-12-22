import { useEffect } from 'react'
import { Link } from 'react-router'
import { ArrowUpRight, ButtonLink, Container, Logo, StatusDot, TextLink } from '../components/ui'
import { BILLING_PORTAL_URL, EMAIL, PLAN, whatsappLink } from '../lib/site'

/** Client billing page (/clients, alias /pay). Stripe hosts everything that involves money. */
export default function Clients() {
  useEffect(() => {
    document.title = 'Client billing | Betaweb'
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
            <StatusDot /> Client billing
          </p>
          <h1 className="mt-6 text-[clamp(2.7rem,5.6vw,5.25rem)] font-medium leading-[0.93] tracking-[-0.055em]">
            Your billing, <span className="font-serif font-normal italic tracking-[-0.02em]">in one place.</span>
          </h1>

          <div className="mt-12 grid gap-3 lg:grid-cols-2">
            <section className="grain flex flex-col rounded-[28px] bg-ink p-7 text-paper sm:p-10">
              <h2 className="text-[26px] font-medium tracking-[-0.035em]">Website Plan</h2>
              <p className="mt-4 max-w-[44ch] text-[16px] leading-relaxed text-paper/60">
                Update your card or download invoices. Stripe emails you a sign-in code, so only you can get in.
              </p>
              <div className="mt-8 lg:mt-auto lg:pt-8">
                <ButtonLink href={BILLING_PORTAL_URL} variant="signal" external>
                  Manage billing
                </ButtonLink>
              </div>
            </section>

            <section className="flex flex-col rounded-[28px] bg-bone p-7 sm:p-10">
              <h2 className="text-[26px] font-medium tracking-[-0.035em]">Invoices and project work</h2>
              <p className="mt-4 max-w-[44ch] text-[16px] leading-relaxed text-ink/65">
                We email you an invoice or payment link from Stripe. Open it to pay securely. Can’t find it? Message us
                and we’ll send it again.
              </p>
              <div className="mt-8 lg:mt-auto lg:pt-8">
                <ButtonLink href={whatsappLink('Hi Betaweb! I have a question about an invoice.')} external>
                  Message us
                </ButtonLink>
              </div>
            </section>
          </div>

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
