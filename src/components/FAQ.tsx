import { useState } from 'react'
import { faqs, type Faq } from '../content/faqs'
import { DRAFTS, EMAIL, whatsappLink } from '../lib/site'
import { ButtonLink, Container, Eyebrow, Plus, Reveal } from './ui'

export function FaqList({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <ul className="border-b border-ink/15">
      {items.map((f, i) => {
        const isOpen = open === i
        return (
          <li key={f.q} className="border-t border-ink/15">
            <h3>
              <button
                type="button"
                id={`faq-q-${i}`}
                aria-expanded={isOpen}
                aria-controls={`faq-a-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center justify-between gap-6 py-5 text-left text-[clamp(1.1rem,1.5vw,1.3rem)] font-medium tracking-[-0.025em] sm:py-6"
              >
                {f.q}
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-full border transition-all duration-500 ease-expo ${
                    isOpen ? 'rotate-45 border-ink bg-ink text-signal' : 'border-ink/20 group-hover:border-ink/50'
                  }`}
                >
                  <Plus className="size-3.5" />
                </span>
              </button>
            </h3>
            <div
              id={`faq-a-${i}`}
              role="region"
              aria-labelledby={`faq-q-${i}`}
              aria-hidden={!isOpen}
              className={`grid transition-[grid-template-rows] duration-500 ease-expo ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
            >
              <div className="overflow-hidden">
                <p className="max-w-[62ch] pb-7 pr-12 text-[16.5px] leading-[1.65] text-ink/65">{f.a}</p>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

/** Homepage section with the main questions. The rest are on /faq. */
export default function FAQ() {
  return (
    <section id="faq" className="pb-16 sm:pb-32">
      <Container className="grid gap-9 border-t border-ink/15 pt-14 sm:pt-28 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <Reveal className="lg:sticky lg:top-32">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="mt-3 text-[clamp(2rem,3.6vw,3.125rem)] font-medium leading-[1.05] tracking-[-0.035em]">
              Straight answers.
            </h2>
            <p className="mt-6 max-w-[34ch] text-[17px] leading-relaxed text-ink/60">
              Something we didn’t cover?{' '}
              <a
                href={whatsappLink(DRAFTS.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
              >
                Message us on WhatsApp
              </a>{' '}
              or email{' '}
              <a href={`mailto:${EMAIL}`} className="text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
                {EMAIL}
              </a>
              . A real person replies within one business day.
            </p>
          </Reveal>
        </div>

        <Reveal delay={100} className="lg:col-span-7 lg:col-start-6">
          <FaqList items={faqs.filter((f) => f.top)} />
          <ButtonLink href="/faq" className="mt-8">
            See all {faqs.length} questions
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  )
}
