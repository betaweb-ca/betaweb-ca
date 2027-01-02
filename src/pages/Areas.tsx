import { Link } from 'react-router'
import ArticlePage from '../components/ArticlePage'
import { areas } from '../content/areas'
import { PLANS, SETUP_FEE } from '../lib/plans'

export function Canada() {
  return (
    <ArticlePage
      title="Web design for small businesses across Canada"
      intro="We’re based in Ontario and build websites for businesses anywhere in the country. Everything happens by phone, video call and WhatsApp, so your city doesn’t change the price or the service."
    >
      <div className="grid gap-x-10 gap-y-10 border-t border-ink/15 pt-10 sm:grid-cols-2 lg:grid-cols-3">
        {areas.map(([region, cities]) => (
          <section key={region}>
            <h2 className="text-[20px] font-medium tracking-[-0.025em]">{region}</h2>
            <p className="mt-2 max-w-[40ch] text-[16px] leading-relaxed text-ink/65">{cities.join(', ')}</p>
          </section>
        ))}
      </div>
      <article className="prose mt-16">
        <p>Don’t see your town? We work there too.</p>
        <h2>How it works from a distance</h2>
        <ol>
          <li>We talk for 30 minutes about your business and your customers.</li>
          <li>Your custom website preview is live within 3 business days, with two rounds of revisions.</li>
          <li>We connect your domain and launch once you approve it.</li>
          <li>You message us when something needs changing.</li>
        </ol>
        <h2>Set up for local customers</h2>
        <p>
          Your website says clearly what you do and which areas you serve, so people and search engines both understand it. Our{' '}
          <Link to="/blog/rank-on-google-in-your-city">local Google checklist</Link> covers what you can do yourself, starting
          with your Google Business Profile.
        </p>
        <h2>What it costs</h2>
        <p>
          ${PLANS.basic.monthly} a month for up to {PLANS.basic.pages} pages, or ${PLANS.premium.monthly} a month for up to{' '}
          {PLANS.premium.pages} pages with a custom mailbox. Both are in Canadian dollars plus tax. The ${SETUP_FEE} setup fee is waived, and <Link to="/terms">terms apply</Link>.{' '}
          <Link to="/#pricing">Compare the plans</Link>.
        </p>
      </article>
    </ArticlePage>
  )
}

export function Toronto() {
  return (
    <ArticlePage
      title="Web design for Toronto small businesses"
      intro="Custom websites for Toronto and GTA businesses, from an Ontario studio with a Toronto client you can visit online today."
      crumb={{ href: '/web-design-canada', label: 'All areas' }}
    >
      <article className="prose">
        <h2>Toronto work: Alphanix</h2>
        <p>
          Alphanix is a Toronto apparel brand that sells heavyweight tees. We built its Shopify store, with collections
          arranged by fit, prices in Canadian and US dollars, and a layout designed for phones first. You can{' '}
          <a href="https://alphanix.ca" target="_blank" rel="noopener noreferrer">visit alphanix.ca</a> and try it.
        </p>
        <h2>Standing out in a crowded city</h2>
        <p>Toronto customers usually have several options nearby. A few things make it easier to choose you:</p>
        <ul>
          <li><strong>Name your neighbourhoods.</strong> “Serving Leslieville and the Beaches” tells people more than “serving the GTA”.</li>
          <li><strong>Show proof early.</strong> Put reviews and photos of real jobs near the top.</li>
          <li><strong>Make contact quick.</strong> A tappable phone number and a short form suit people searching on the move.</li>
          <li><strong>Mention the practical details.</strong> Parking, transit stops and travel fees are common questions.</li>
        </ul>
        <h2>What it costs</h2>
        <p>
          ${PLANS.basic.monthly} a month for up to {PLANS.basic.pages} pages, or ${PLANS.premium.monthly} a month for up to{' '}
          {PLANS.premium.pages}, plus HST. The ${SETUP_FEE} setup fee is waived, and <Link to="/terms">terms apply</Link>. <Link to="/#pricing">Compare the plans</Link>, or
          read <Link to="/blog/small-business-website-cost-canada">what other Canadian companies charge</Link>.
        </p>
      </article>
    </ArticlePage>
  )
}
