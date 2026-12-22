import { useEffect } from 'react'
import { ButtonLink, Container, Logo } from '../components/ui'
import { Link } from 'react-router'

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page not found | Betaweb'
  }, [])

  return (
    <main id="main" className="flex min-h-svh flex-col">
      <Container className="flex h-[72px] items-center">
        <Link to="/" aria-label="Betaweb home">
          <Logo />
        </Link>
      </Container>
      <Container className="flex flex-1 flex-col justify-center py-24">
        <p className="font-mono text-[11.5px] uppercase tracking-[0.16em] text-ink/50">Error 404</p>
        <h1 className="mt-6 text-[clamp(2.8rem,8vw,7.5rem)] font-medium leading-[0.92] tracking-[-0.055em]">
          This page is <span className="font-serif font-normal italic tracking-[-0.02em]">still in beta.</span>
        </h1>
        <p className="mt-6 max-w-[40ch] text-[17px] leading-relaxed text-ink/60">
          We couldn’t find what you were looking for. Head back home, or visit the existing clients page.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
          <ButtonLink href="/">Back to home</ButtonLink>
          <Link to="/clients" className="text-[15px] font-medium underline decoration-ink/30 underline-offset-4">
            Existing Clients
          </Link>
        </div>
      </Container>
    </main>
  )
}
