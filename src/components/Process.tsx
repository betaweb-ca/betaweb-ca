import { useEffect, useRef, useState, type ReactNode } from 'react'
import { PLAN } from '../lib/site'
import { Container, Eyebrow, Reveal } from './ui'

const steps: { v: string; when: string; title: ReactNode; body: string }[] = [
  {
    v: 'v0.1',
    when: 'Day 1',
    title: 'Discovery call',
    body: 'A quick 30-minute call to learn about your business, your customers and your brand. No pressure, no jargon.',
  },
  {
    v: 'v0.3',
    when: 'Week 1',
    title: 'Custom design',
    body: 'We design a custom mockup for your brand, not a template anyone else can buy. You see it before we build a thing.',
  },
  {
    v: 'v0.6',
    when: 'Weeks 1–2',
    title: 'Revisions',
    body: 'Two rounds of revisions to make sure everything looks and feels exactly right.',
  },
  {
    v: 'v0.9',
    when: 'Week 2',
    title: 'Build',
    body: 'We build it fast, mobile-first and SEO-ready, with your contact form and instant enquiry alerts wired in.',
  },
  {
    v: 'v1.0',
    when: 'Weeks 2–3',
    title: (
      <>
        Launch. <span className="font-serif font-normal italic tracking-[-0.01em]">Out of beta.</span>
      </>
    ),
    body: 'We handle the domain, DNS and go-live checklist. You just say go.',
  },
  {
    v: 'v1.x',
    when: 'Every month after',
    title: 'Ongoing care',
    body: `Hosting, security, domain renewal and the changes you ask for, all part of your $${PLAN.monthly} plan. Just message us.`,
  },
]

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
            <Eyebrow index="04" tone="light">
              Process
            </Eyebrow>
            <h2 className="mt-6 text-[clamp(2rem,3.6vw,3.125rem)] font-medium leading-[0.95] tracking-[-0.05em]">
              From first call <br />
              to <span className="font-serif font-normal italic tracking-[-0.02em] text-signal">live.</span>
            </h2>
            <p className="mt-7 max-w-[40ch] text-[17px] leading-relaxed text-paper/60">
              Most websites go live within 2–3 weeks of our first call. You see the design before we build, and we
              handle every technical step.
            </p>
            <div className="mt-9 inline-flex items-center gap-3 rounded-full border border-paper/15 px-4 py-2.5 font-mono text-[11.5px] uppercase tracking-[0.12em] text-paper/70">
              <span className="size-1.5 rounded-full bg-signal" />
              Typical launch · 2–3 weeks
            </div>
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
                key={s.v}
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
                <p className="flex items-baseline gap-4 font-mono text-[12.5px]">
                  <span className={`transition-colors duration-500 ${on ? 'text-signal' : 'text-paper/45'}`}>{s.v}</span>
                  <span className="uppercase tracking-[0.12em] text-paper/40">{s.when}</span>
                </p>
                <h3 className="mt-3 text-[clamp(1.6rem,2.6vw,2.3rem)] font-medium leading-[1.05] tracking-[-0.04em]">
                  {s.title}
                </h3>
                <p className="mt-3 max-w-[52ch] text-[16.5px] leading-[1.6] text-paper/60">{s.body}</p>
              </li>
            )
          })}
        </ol>
      </Container>
    </section>
  )
}
