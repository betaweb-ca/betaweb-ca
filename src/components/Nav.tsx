import { useEffect, useState } from 'react'
import { PLAN, whatsappLink } from '../lib/site'
import { ArrowRight, ButtonLink, Container, Logo, SmartLink, StatusDot, WhatsApp } from './ui'

const links = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
  { href: '/clients', label: 'Billing' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const solid = scrolled || open

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`border-b transition-[background-color,border-color] duration-500 ${
          solid ? 'border-ink/10 bg-paper/80 backdrop-blur-xl' : 'border-transparent bg-transparent'
        }`}
      >
        <Container className="flex h-[72px] items-center justify-between gap-6">
          <a href="#top" aria-label="Betaweb, back to top" onClick={() => setOpen(false)}>
            <Logo />
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-0.5">
              {links.map((l) => (
                <li key={l.href}>
                  <SmartLink
                    href={l.href}
                    className="rounded-full px-3.5 py-2 text-[14px] text-ink/65 transition-colors duration-300 hover:bg-ink/[0.05] hover:text-ink"
                  >
                    {l.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-5">
            <span className="hidden items-center gap-2.5 font-mono text-[11.5px] uppercase tracking-[0.12em] text-ink/55 xl:inline-flex">
              <StatusDot /> Taking new clients
            </span>
            <div className="hidden sm:block">
              <ButtonLink href="#pricing">Get started</ButtonLink>
            </div>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-ink/15 px-4 font-mono text-[12px] uppercase tracking-[0.12em] lg:hidden"
            >
              <span className="relative block h-2.5 w-3.5" aria-hidden>
                <span
                  className={`absolute left-0 h-px w-full bg-current transition-transform duration-300 ${open ? 'top-1/2 rotate-45' : 'top-0'}`}
                />
                <span
                  className={`absolute left-0 h-px w-full bg-current transition-transform duration-300 ${open ? 'top-1/2 -rotate-45' : 'bottom-0'}`}
                />
              </span>
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
        </Container>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[72px] overflow-y-auto bg-paper lg:hidden"
      >
        <Container className="flex min-h-full flex-col pb-10 pt-6">
          <ul className="border-t border-ink/10">
            {links.map((l, i) => (
              <li key={l.href} className="border-b border-ink/10">
                <SmartLink
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between py-5 text-[34px] font-medium tracking-[-0.04em]"
                >
                  {l.label}
                  <span className="font-mono text-[12px] tracking-normal text-ink/40">0{i + 1}</span>
                </SmartLink>
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-10">
            <a
              href="#pricing"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-2xl bg-ink px-6 py-5 text-[18px] font-medium text-paper"
            >
              Get started · ${PLAN.monthly}/mo <ArrowRight className="size-4 text-signal" />
            </a>
            <a
              href={whatsappLink('Hi Betaweb! I have a question about a website.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-between rounded-2xl border border-ink/15 px-6 py-5 text-[18px] font-medium"
            >
              Chat on WhatsApp <WhatsApp className="size-5" />
            </a>
            <p className="mt-5 flex items-center gap-2.5 font-mono text-[12px] uppercase tracking-[0.12em] text-ink/55">
              <StatusDot /> Taking new clients
            </p>
          </div>
        </Container>
      </div>
    </header>
  )
}
