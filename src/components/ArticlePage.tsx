import type { ReactNode } from 'react'
import { FROM_PRICE } from '../lib/plans'
import { SetupNote } from './SetupOffer'
import Footer from './Footer'
import Nav from './Nav'
import { ButtonLink, Container, SmartLink } from './ui'

/** Sign-up prompt and footer that end every page except the homepage. */
export function PageEnd() {
  return (
    <section className="grain mx-2 mb-2 rounded-[24px] bg-ink text-paper sm:mx-3 sm:mb-3 sm:rounded-[32px]">
      <Container className="pb-10 pt-16 sm:pt-20">
        <h2 className="max-w-[20ch] text-[clamp(2rem,3.6vw,3.125rem)] font-medium leading-[1.05] tracking-[-0.035em]">
          Need a website for your business?
        </h2>
        <p className="mt-5 max-w-[46ch] text-[17px] leading-relaxed text-paper/60">
          We set it up free, then look after it from ${FROM_PRICE} a month plus tax. Get in touch and we’ll call you the same business day.
        </p>
        <p className="mt-3 text-[14.5px] text-paper/60">
          <SetupNote />
        </p>
        <ButtonLink href="/get-started" variant="signal" className="mt-8">
          Get started today
        </ButtonLink>
        <Footer />
      </Container>
    </section>
  )
}

/** Shared layout for blog posts and location pages. */
export default function ArticlePage({
  title,
  intro,
  crumb,
  children,
  after,
}: {
  title: string
  intro?: ReactNode
  crumb?: { href: string; label: string }
  children: ReactNode
  after?: ReactNode
}) {
  return (
    <>
      <Nav />
      <main id="main" className="pb-20 pt-[120px] sm:pb-28 sm:pt-[152px]">
        <Container>
          {crumb && (
            <SmartLink href={crumb.href} className="text-[15px] text-ink/60 underline decoration-ink/25 underline-offset-4 hover:text-ink">
              {crumb.label}
            </SmartLink>
          )}
          <h1 className="mt-4 max-w-[22ch] text-[clamp(2.1rem,4.4vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.04em]">
            {title}
          </h1>
          {intro && <div className="mt-5 max-w-[60ch] text-[17px] leading-[1.6] text-ink/65">{intro}</div>}
          <div className="mt-12">{children}</div>
          {after}
        </Container>
      </main>
      <PageEnd />
    </>
  )
}
