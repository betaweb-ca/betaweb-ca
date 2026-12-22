import { useEffect } from 'react'
import CheckoutNotice from '../components/CheckoutNotice'
import Contact from '../components/Contact'
import FAQ from '../components/FAQ'
import Hero from '../components/Hero'
import Included from '../components/Included'
import Nav from '../components/Nav'
import Pricing from '../components/Pricing'
import Principles from '../components/Principles'
import Process from '../components/Process'
import Services from '../components/Services'
import Work from '../components/Work'

export default function Home() {
  useEffect(() => {
    document.title = 'Betaweb | Premium websites for small businesses, $59/month'
  }, [])

  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Included />
        <Work />
        <Services />
        <Principles />
        <div className="h-2 sm:h-3" aria-hidden />
        <Process />
        <Pricing />
        <FAQ />
        <Contact />
      </main>
      <CheckoutNotice />
    </>
  )
}
