import CheckoutNotice from '../components/CheckoutNotice'
import Contact from '../components/Contact'
import FAQ from '../components/FAQ'
import Hero from '../components/Hero'
import Nav from '../components/Nav'
import Pricing from '../components/Pricing'
import { ProcessSummary } from '../components/Process'
import Work from '../components/Work'

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Work />
        <Pricing />
        <ProcessSummary />
        <FAQ />
        <Contact />
      </main>
      <CheckoutNotice />
    </>
  )
}
