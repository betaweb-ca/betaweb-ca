import { PLAN } from '../lib/site'
import { Container, Eyebrow, Reveal } from './ui'

const promises = [
  {
    title: 'No hidden charges.',
    body: `$${PLAN.monthly} a month covers design, hosting, your domain, security and ongoing changes. The price you sign up for is the price you pay.`,
  },
  {
    title: 'Custom, never a template.',
    body: 'Every site is designed for your brand from scratch, not a theme anyone else can buy. Two rounds of revisions get it exactly right.',
  },
  {
    title: 'Fast, modern builds.',
    body: 'No bloated page builders. Sites that load quickly on any phone, with performance, SEO and accessibility built in from day one.',
  },
  {
    title: 'Real people, real replies.',
    body: 'Message us on WhatsApp and a real person replies within one business day. Edits are part of your plan, not an upsell.',
  },
]

export default function Principles() {
  return (
    <section id="promises" className="mx-2 rounded-[24px] bg-bone py-20 sm:mx-3 sm:rounded-[32px] sm:py-28">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow index="03">Promises</Eyebrow>
            <h2 className="mt-6 text-[clamp(2rem,3.6vw,3.125rem)] font-medium leading-[0.95] tracking-[-0.05em]">
              Four promises.{' '}
              <span className="whitespace-nowrap font-serif font-normal italic tracking-[-0.02em]">No fine print.</span>
            </h2>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-4 lg:col-start-9">
            <p className="max-w-[40ch] text-[17px] leading-relaxed text-ink/60">
              Agency-grade design and code, at a price a small business can actually plan around.
            </p>
          </Reveal>
        </div>

        <ol className="mt-14 grid gap-x-8 sm:mt-20 md:grid-cols-2 xl:grid-cols-4">
          {promises.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={i * 90} className="flex h-full flex-col border-t border-ink/20 pb-8 pt-6 sm:pb-10">
                <span className="font-mono text-[12px] text-ink/50">§ 0{i + 1}</span>
                <h3 className="mt-6 max-w-[14ch] text-[clamp(1.6rem,2.2vw,2rem)] font-medium leading-[1.05] tracking-[-0.04em] sm:mt-16">
                  {p.title}
                </h3>
                <p className="mt-4 max-w-[38ch] text-[16px] leading-[1.6] text-ink/60">{p.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
