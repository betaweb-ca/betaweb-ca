import { FROM_PRICE } from '../lib/plans'
import { DRAFTS, EMAIL, WHATSAPP_DISPLAY, whatsappLink } from '../lib/site'
import { Logo, SmartLink, StatusDot } from './ui'

const footerLinks = [
  { href: '/#work', label: 'Work' },
  { href: '/#services', label: 'Services' },
  { href: '/#pricing', label: 'Pricing' },
  { href: '/how-it-works', label: 'How it works' },
  { href: '/faq', label: 'FAQ' },
  { href: '/blog', label: 'Blog' },
  { href: '/#contact', label: 'Contact' },
  { href: '/web-design-canada', label: 'Areas we serve' },
  { href: '/web-design-toronto', label: 'Toronto web design' },
  { href: '/clients', label: 'Existing Clients' },
  { href: '/terms', label: 'Terms' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/sitemap', label: 'Sitemap' },
]

const label = 'font-mono text-[11px] uppercase tracking-[0.14em] text-paper/50'

/** Site footer. Sits on an ink surface, at the end of the contact section or of an article page. */
export default function Footer() {
  return (
    <footer className="mt-14 border-t border-paper/12 pt-10 sm:mt-32">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Logo tone="light" />
          <p className="mt-5 max-w-[36ch] text-[15px] leading-relaxed text-paper/50">
            Websites for small businesses across Canada from ${FROM_PRICE} a month, and custom software for bigger ones.
          </p>
        </div>
        <nav aria-label="Footer" className="lg:col-span-3 lg:col-start-7">
          <p className={label}>Studio</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
            {footerLinks.map((l) => (
              <li key={l.href}>
                <SmartLink href={l.href} className="text-[15px] text-paper/70 transition-colors hover:text-paper">
                  {l.label}
                </SmartLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="lg:col-span-3 lg:col-start-10">
          <p className={label}>Contact</p>
          <ul className="mt-4 space-y-2.5 text-[15px] text-paper/70">
            <li>
              <a href={whatsappLink(DRAFTS.general)} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-paper">
                WhatsApp {WHATSAPP_DISPLAY}
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className="transition-colors hover:text-paper">
                {EMAIL}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-paper/12 pt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-paper/40">
        <span>© {new Date().getFullYear()} Betaweb · Built in Canada</span>
        <span className="hidden items-center gap-2.5 sm:inline-flex">
          <StatusDot /> Taking new clients
        </span>
        <a href="#top" className="transition-colors hover:text-paper">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
