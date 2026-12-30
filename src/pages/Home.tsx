import CheckoutNotice from '../components/CheckoutNotice'
import Contact from '../components/Contact'
import FAQ from '../components/FAQ'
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
        <Work />
        <Services />
        <Process />
        <Pricing />
        <FAQ />
        <Contact />
      </main>
      <CheckoutNotice />
    </>
  )
}
