import Checks from '../components/Checks'
import CheckoutNotice from '../components/CheckoutNotice'
import Contact from '../components/Contact'
import Designed from '../components/Designed'
import FAQ from '../components/FAQ'
import Familiar from '../components/Familiar'
import Hero from '../components/Hero'
import Nav from '../components/Nav'
import Pricing from '../components/Pricing'
import Process from '../components/Process'
import Services from '../components/Services'
import Value from '../components/Value'
import Work from '../components/Work'

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Value />
        <Designed />
        <Work />
        <Familiar />
        <Services />
        <Process />
        <Checks />
        <Pricing />
        <FAQ />
        <Contact />
      </main>
      <CheckoutNotice />
    </>
  )
}
