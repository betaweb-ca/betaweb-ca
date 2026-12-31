import { PageEnd } from '../components/ArticlePage'
import Checks from '../components/Checks'
import Nav from '../components/Nav'
import Process from '../components/Process'
import { Container } from '../components/ui'

export default function HowItWorks() {
  return (
    <>
      <Nav />
      <main id="main" className="pb-20 pt-[120px] sm:pb-28 sm:pt-[152px]">
        <Container className="pb-12 sm:pb-16">
          <h1 className="max-w-[22ch] text-[clamp(2.1rem,4.4vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.04em]">
            How we build your website
          </h1>
          <p className="mt-5 max-w-[60ch] text-[17px] leading-[1.6] text-ink/65">
            What we do, when we do it, and the small part we need from you.
          </p>
        </Container>
        <Process />
        <Checks />
      </main>
      <PageEnd />
    </>
  )
}
