import { useEffect, useRef, useState } from 'react'
import { ButtonLink, Container, Eyebrow, Reveal } from './ui'

const steps: { when: string; title: string; body: string; you: string }[] = [
  {
    when: 'Day 1',
    title: 'Discovery call',
    body: 'Fill in our short form and we call you the same business day. We take about 30 minutes to learn about your business, your customers and your brand. No pressure, no jargon.',
    you: 'A short form and a 30-minute call',
  },
  {
    when: 'Week 1',
    title: 'Custom design',
    body: 'We design a custom mockup for your brand, not a template anyone else can buy. You see it before we build a thing.',
    you: 'Send us your logo and photos, if you have them',
  },
  {
    when: 'Weeks 1–2',
    title: 'Revisions',
    body: 'Two rounds of revisions to make sure everything looks and feels exactly right.',
    you: 'Tell us what to change',
  },
  {
    when: 'Week 2',
    title: 'Build',
    body: 'We build it fast, mobile-first and SEO-ready, with your contact form and instant enquiry alerts wired in.',
    you: 'Nothing',
  },
  {
    when: 'Weeks 2–3',
    title: 'Launch',
    body: 'We handle the domain, DNS and go-live checklist. You just say go.',
    you: 'Say go',
  },
  {
    when: 'Every month after',
    title: 'Ongoing care',
    body: 'Hosting, security, domain renewal and minor changes, all part of your monthly plan. Just message us.',
    you: 'Message us when something changes',
  },
]

/** Homepage section: the steps at a glance. The full version is on /how-it-works. */
export function ProcessSummary() {
  return (
    <section id="process" className="grain mx-2 rounded-[24px] bg-ink py-14 text-paper sm:mx-3 sm:rounded-[32px] sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <Eyebrow tone="light">Process</Eyebrow>
          <h2 className="mt-3 text-[clamp(2rem,3.6vw,3.125rem)] font-medium leading-[1.05] tracking-[-0.035em]">
            From first call <br />
            to live.
          </h2>
          <p className="mt-6 max-w-[40ch] text-[17px] leading-relaxed text-paper/60">
            Most websites go live within 2–3 weeks of our first call. You see the design before we build.
          </p>
        </Reveal>
        <Reveal delay={100} className="lg:col-span-6 lg:col-start-7">
          <ol className="border-b border-paper/12">
            {steps.map((s) => (
              <li key={s.when} className="flex items-baseline justify-between gap-6 border-t border-paper/12 py-4">
                <h3 className="text-[19px] font-medium tracking-[-0.025em] sm:text-[22px]">{s.title}</h3>
                <p className="text-right text-[15px] text-paper/60">{s.when}</p>
              </li>
            ))}
          </ol>
          <ButtonLink href="/how-it-works" variant="signal" className="mt-8">
            See how it works
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  )
}

/** Every step in full, for /how-it-works. */
export default function Process() {
  const listRef = useRef<HTMLOListElement>(null)
  const itemRefs = useRef<(HTMLLIElement | null)[]>([])
  const [fill, setFill] = useState(0)
  const [reached, setReached] = useState(0)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const list = listRef.current
      if (!list) return
      const r = list.getBoundingClientRect()
      const line = Math.max(0, Math.min(r.height, window.innerHeight * 0.6 - r.top))
      setFill(line)
      setReached(itemRefs.current.filter((el) => el && el.offsetTop + 10 <= line).length)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section id="process" className="grain mx-2 rounded-[24px] bg-ink py-20 text-paper sm:mx-3 sm:rounded-[32px] sm:py-28">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal className="lg:sticky lg:top-32">
            <Eyebrow tone="light">Process</Eyebrow>
            <h2 className="mt-3 text-[clamp(2rem,3.6vw,3.125rem)] font-medium leading-[1.05] tracking-[-0.035em]">
              From first call <br />
              to live.
            </h2>
            <p className="mt-7 max-w-[40ch] text-[17px] leading-relaxed text-paper/60">
              Most websites go live within 2–3 weeks of our first call. You see the design before we build, and we
              handle every technical step.
            </p>
          </Reveal>
        </div>

        <ol ref={listRef} className="relative lg:col-span-6 lg:col-start-7">
          <span aria-hidden className="absolute bottom-3 left-[11px] top-3 w-px bg-paper/12">
            <span className="block w-full bg-signal" style={{ height: fill }} />
          </span>
          {steps.map((s, i) => {
            const on = i < reached
            return (
              <li
                key={s.when}
                ref={(el) => {
                  itemRefs.current[i] = el
                }}
                className="relative pb-14 pl-12 last:pb-0 sm:pb-16 sm:pl-16"
              >
                <span
                  aria-hidden
                  className={`absolute left-0 top-[3px] grid size-[23px] place-items-center rounded-full border transition-colors duration-500 ${
                    on ? 'border-signal bg-signal' : 'border-paper/25 bg-ink'
                  }`}
                >
                  <span className={`size-[7px] rounded-full transition-colors ${on ? 'bg-ink' : 'bg-paper/25'}`} />
                </span>
                <p className={`text-[15px] transition-colors duration-500 ${on ? 'text-signal' : 'text-paper/50'}`}>{s.when}</p>
                <h3 className="mt-3 text-[clamp(1.6rem,2.6vw,2.3rem)] font-medium leading-[1.05] tracking-[-0.04em]">
                  {s.title}
                </h3>
                <p className="mt-3 max-w-[52ch] text-[16.5px] leading-[1.6] text-paper/60">{s.body}</p>
                <p className="mt-4 text-[15.5px] text-paper/60">
                  Your part: <span className="font-medium text-paper">{s.you}</span>
                </p>
              </li>
            )
          })}
        </ol>
      </Container>
    </section>
  )
}
