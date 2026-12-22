import { useEffect, useState } from 'react'
import { Check, WhatsApp } from './ui'

const steps = [
  { v: 'v0.1', label: 'Discovery call', when: 'Day 1' },
  { v: 'v0.3', label: 'Custom design mockup', when: 'Wk 1' },
  { v: 'v0.6', label: 'Two rounds of revisions', when: 'Wk 1–2' },
  { v: 'v0.9', label: 'Build + SEO setup', when: 'Wk 2' },
  { v: 'v1.0', label: 'Live on your domain', when: 'Wk 2–3' },
]

const HOLD = 3

/**
 * Hero artifact: a small-business website moving from first call to live.
 * Illustrates our real process and timeline; loops, holding on "Live".
 */
export default function ReleaseCard() {
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPhase(steps.length)
      return
    }
    const id = window.setInterval(() => {
      setPhase((p) => (p >= steps.length + HOLD ? 0 : p + 1))
    }, 1300)
    return () => window.clearInterval(id)
  }, [])

  const done = Math.min(phase, steps.length)
  const live = phase >= steps.length
  const pct = Math.round((done / steps.length) * 100)

  return (
    <div className="relative">
      <div className="grain relative overflow-hidden rounded-[22px] bg-ink p-5 text-paper shadow-[0_40px_90px_-40px_rgba(14,14,12,0.65)] sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="truncate font-mono text-[12.5px] text-paper/85">yourbusiness.ca</p>
            <p className="mt-1 font-mono text-[11px] text-paper/40">new website · progress</p>
          </div>
          <span
            className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors duration-500 ${
              live ? 'bg-signal text-ink' : 'bg-paper/[0.07] text-paper/70'
            }`}
          >
            <span className={`size-1.5 rounded-full ${live ? 'bg-ink' : 'animate-pulse bg-paper/70'}`} />
            {live ? 'Live' : 'Building'}
          </span>
        </div>

        <ol className="mt-5">
          {steps.map((s, i) => {
            const isDone = i < done
            const isActive = i === phase && !live
            const isFinal = i === steps.length - 1
            return (
              <li
                key={s.v}
                className="grid grid-cols-[22px_44px_1fr_auto] items-center gap-3 border-t border-paper/[0.08] py-[13px]"
              >
                <span className="grid size-[18px] place-items-center">
                  {isDone ? (
                    <span className="grid size-[18px] place-items-center rounded-full bg-signal text-ink">
                      <Check className="size-3" />
                    </span>
                  ) : isActive ? (
                    <span className="size-[18px] animate-spin rounded-full border-2 border-paper/15 border-t-signal" />
                  ) : (
                    <span className="size-[18px] rounded-full border border-paper/20" />
                  )}
                </span>
                <span
                  className={`font-mono text-[12px] transition-colors duration-500 ${isFinal && isDone ? 'text-signal' : 'text-paper/45'}`}
                >
                  {s.v}
                </span>
                <span
                  className={`truncate text-[14.5px] tracking-[-0.01em] transition-colors duration-500 ${
                    isDone || isActive ? 'text-paper' : 'text-paper/35'
                  } ${isFinal ? 'font-serif text-[18px] italic' : ''}`}
                >
                  {s.label}
                </span>
                <span className="font-mono text-[11.5px] text-paper/40">{s.when}</span>
              </li>
            )
          })}
        </ol>

        <div className="mt-2 border-t border-paper/[0.08] pt-4">
          <div className="h-1 overflow-hidden rounded-full bg-paper/10">
            <div
              className="h-full rounded-full bg-signal transition-[width] duration-1000 ease-expo"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-paper/45">
            <span>Domain · Hosting · SSL included</span>
            <span className={live ? 'text-signal' : ''}>{live ? 'Live in 2–3 weeks' : `${pct}%`}</span>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-6 -left-6 hidden items-center gap-3 rounded-2xl bg-paper px-4 py-3 shadow-[0_20px_50px_-20px_rgba(14,14,12,0.35)] ring-1 ring-ink/10 lg:flex">
        <span className="grid size-9 place-items-center rounded-xl bg-bone text-ink">
          <WhatsApp className="size-[18px]" />
        </span>
        <span>
          <span className="block font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink/50">Need a change?</span>
          <span className="block text-[14px] font-medium tracking-[-0.01em]">Message us. Edits are included.</span>
        </span>
      </div>
    </div>
  )
}
