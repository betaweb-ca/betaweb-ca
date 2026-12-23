import { useEffect } from 'react'
import { Link } from 'react-router'
import { Container, Logo, TextLink } from './ui'

/** Plain layout shared by the terms and privacy pages. */
export default function LegalPage({
  title,
  updated,
  summary,
  sections,
}: {
  title: string
  updated: string
  summary?: [string, string][]
  sections: [string, string[]][]
}) {
  useEffect(() => {
    document.title = `${title} | Betaweb`
  }, [title])

  return (
    <div className="min-h-svh pb-24">
      <Container className="flex h-[72px] items-center justify-between gap-4">
        <Link to="/" aria-label="Betaweb home">
          <Logo />
        </Link>
        <TextLink href="/">Back to site</TextLink>
      </Container>
      <main id="main">
        <Container className="pt-12 sm:pt-16">
          <div className="max-w-[68ch]">
            <h1 className="text-[clamp(2rem,3.6vw,3.125rem)] font-medium leading-[1.05] tracking-[-0.035em]">{title}</h1>
            <p className="mt-4 text-[15px] text-ink/60">Last updated {updated}</p>

            {summary && (
              <dl className="mt-10 rounded-[20px] bg-bone px-6 py-2">
                {summary.map(([k, v]) => (
                  <div key={k} className="grid gap-1 border-b border-ink/12 py-4 last:border-0 sm:grid-cols-[9rem_1fr]">
                    <dt className="text-[15px] font-medium">{k}</dt>
                    <dd className="text-[15.5px] leading-relaxed text-ink/75">{v}</dd>
                  </div>
                ))}
              </dl>
            )}

            {sections.map(([heading, paragraphs], i) => (
              <section key={heading} className="mt-9">
                <h2 className="text-[19px] font-medium tracking-[-0.02em]">
                  {i + 1}. {heading}
                </h2>
                {paragraphs.map((text) => (
                  <p key={text} className="mt-3 text-[16px] leading-[1.65] text-ink/70">
                    {text}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </Container>
      </main>
    </div>
  )
}
