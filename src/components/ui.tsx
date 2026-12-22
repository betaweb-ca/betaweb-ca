import type { CSSProperties, ReactNode } from 'react'
import { Link } from 'react-router'

export function Container({ className = '', children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 ${className}`}>{children}</div>
}

export function Reveal({
  delay = 0,
  className = '',
  children,
}: {
  delay?: number
  className?: string
  children: ReactNode
}) {
  return (
    <div data-reveal className={className} style={{ '--d': `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  )
}

export function Eyebrow({
  index,
  children,
  tone = 'dark',
  className = '',
}: {
  index: string
  children: ReactNode
  tone?: 'dark' | 'light'
  className?: string
}) {
  const light = tone === 'light'
  return (
    <p
      className={`flex items-center gap-3 font-mono text-[11.5px] uppercase tracking-[0.16em] ${light ? 'text-paper/55' : 'text-ink/55'} ${className}`}
    >
      <span className={`${light ? 'text-signal' : 'text-ink'}`}>{index}</span>
      <span aria-hidden className={`h-px w-8 ${light ? 'bg-paper/25' : 'bg-ink/25'}`} />
      <span>{children}</span>
    </p>
  )
}

export function StatusDot({ className = '' }: { className?: string }) {
  return (
    <span aria-hidden className={`relative inline-flex size-2 shrink-0 ${className}`}>
      <span className="absolute inset-0 animate-ping rounded-full bg-signal opacity-70" />
      <span className="relative size-2 rounded-full bg-signal ring-1 ring-ink/25" />
    </span>
  )
}

export function Logo({ tone = 'dark', className = '' }: { tone?: 'dark' | 'light'; className?: string }) {
  const light = tone === 'light'
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        className={`relative grid size-8 place-items-center rounded-[9px] ${light ? 'bg-signal text-ink' : 'bg-ink text-paper'}`}
      >
        <span className="-translate-y-px font-serif text-[23px] italic leading-none">b</span>
        <span
          className={`absolute -right-[3px] -top-[3px] size-[9px] rounded-full ${light ? 'bg-paper ring-2 ring-ink' : 'bg-signal ring-2 ring-paper'}`}
        />
      </span>
      <span className="text-[21px] font-semibold tracking-[-0.05em]">betaweb</span>
    </span>
  )
}

type ButtonProps = {
  href: string
  children: ReactNode
  variant?: 'ink' | 'signal'
  className?: string
  external?: boolean
}

const externalProps = { target: '_blank', rel: 'noopener noreferrer' } as const

/** Router link for app paths ("/clients"), plain anchor for in-page hashes and external URLs. */
export function SmartLink({
  href,
  external = false,
  className = '',
  children,
  onClick,
}: {
  href: string
  external?: boolean
  className?: string
  children: ReactNode
  onClick?: () => void
}) {
  if (!external && href.startsWith('/') && !href.startsWith('//')) {
    return (
      <Link to={href} className={className} onClick={onClick}>
        {children}
      </Link>
    )
  }
  return (
    <a href={href} className={className} onClick={onClick} {...(external ? externalProps : {})}>
      {children}
    </a>
  )
}

/** Pill button with a circular arrow "knob". Ink for paper surfaces, signal for ink surfaces. */
export function ButtonLink({ href, children, variant = 'ink', className = '', external = false }: ButtonProps) {
  const ink = variant === 'ink'
  return (
    <SmartLink
      href={href}
      external={external}
      className={`group inline-flex items-center gap-3 rounded-full py-1.5 pl-5 pr-1.5 text-[15px] font-medium tracking-[-0.01em] transition-colors duration-300 ${
        ink ? 'bg-ink text-paper hover:bg-ink-3' : 'bg-signal text-ink hover:bg-[#e2ff73]'
      } ${className}`}
    >
      {children}
      <span
        className={`grid size-8 place-items-center overflow-hidden rounded-full ${ink ? 'bg-signal text-ink' : 'bg-ink text-signal'}`}
      >
        <ArrowUpRight className="size-3.5 transition-transform duration-500 ease-expo group-hover:rotate-45" />
      </span>
    </SmartLink>
  )
}

export function TextLink({
  href,
  children,
  className = '',
  external = false,
}: {
  href: string
  children: ReactNode
  className?: string
  external?: boolean
}) {
  return (
    <SmartLink
      href={href}
      external={external}
      className={`group inline-flex items-center gap-2 text-[15px] font-medium tracking-[-0.01em] ${className}`}
    >
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:100%_1px] bg-[position:0_100%] bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-expo group-hover:bg-[length:0%_1px] group-hover:bg-[position:100%_100%]">
        {children}
      </span>
      {external ? (
        <ArrowUpRight className="size-3.5 transition-transform duration-500 ease-expo group-hover:rotate-45" />
      ) : (
        <ArrowRight className="size-3.5 transition-transform duration-500 ease-expo group-hover:translate-x-1" />
      )}
    </SmartLink>
  )
}

type IconProps = { className?: string }

export function ArrowUpRight({ className = '' }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden className={className}>
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  )
}

export function ArrowRight({ className = '' }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden className={className}>
      <path d="M2.5 8h10.5M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  )
}

export function Check({ className = '' }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden className={className}>
      <path d="m3.5 8.5 3 3 6-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
    </svg>
  )
}

export function Plus({ className = '' }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden className={className}>
      <path d="M8 2.5v11M2.5 8h11" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function Lock({ className = '' }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden className={className}>
      <rect x="3" y="7" width="10" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function WhatsApp({ className = '' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  )
}
