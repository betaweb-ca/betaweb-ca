import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { PLANS, SETUP_FEE } from '../lib/plans'

export type Post = {
  slug: string
  title: string
  description: string
  /** ISO dates. Change `updated` only when the content really changes. */
  published: string
  updated: string
  body: ReactNode
}

const { basic, premium } = PLANS
const money = (n: number) => `$${n.toLocaleString('en-CA')}`

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

export const posts: Post[] = [
  {
    slug: 'small-business-website-cost-canada',
    title: 'How much does a small business website cost in Canada?',
    description:
      'What Canadian small businesses pay for a website in 2026: one-time builds, monthly plans, and the yearly costs that quotes often leave out.',
    published: '2026-12-28',
    updated: '2027-01-02',
    body: (
      <>
        <p>
          For a site of one to five pages, expect to pay about <strong>$1,000 to $3,500</strong> once to a freelancer or
          small studio, <strong>$3,000 to $7,000</strong> to an agency, or roughly <strong>$50 to $300 a month</strong> on
          a plan with nothing upfront. These are prices Canadian companies published in late 2026, before tax.
        </p>
        <h2>One-time prices</h2>
        <table>
          <thead>
            <tr><th>Who builds it</th><th>1 to 5 pages</th></tr>
          </thead>
          <tbody>
            <tr><td>Freelancer</td><td>$1,200 to $3,500</td></tr>
            <tr><td>Small Ontario studio</td><td>$1,000 to $2,500</td></tr>
            <tr><td>Agency</td><td>$3,000 to $7,000</td></tr>
          </tbody>
        </table>
        <p>
          The freelancer and agency figures come from{' '}
          <Ext href="https://cobbandco.ca/blog/website-cost-canada/">Cobb &amp; Co’s 2026 guide</Ext>, and the studio range
          from <Ext href="https://webtacular.ca/guides/how-much-does-a-website-cost-in-canada/">Webtacular</Ext>. Both
          companies sell websites, as we do, so treat them as a guide and get your own quotes.
        </p>
        <h2>Monthly plans</h2>
        <p>
          A <Ext href="https://bildz.com/website-cost/">comparison of designers in and around Kelowna</Ext> found plans with
          no upfront fee at $59 to $299 a month. Our own plans are {money(basic.monthly)} for up to {basic.pages} pages and{' '}
          {money(premium.monthly)} for up to {premium.pages}, with the {money(SETUP_FEE)} setup fee waived (<Link to="/terms">terms apply</Link>). Some plans with a
          12-month minimum start at <Ext href="https://www.brianbusiness.com/websites">$89</Ext> or{' '}
          <Ext href="https://www.itspaul.ca/subscription-websites">$150</Ext> a month for up to four or five pages. When you compare plans, check three things: how many pages you
          get, whether changes are included, and how long you are committed.
        </p>
        <h2>Costs that quotes leave out</h2>
        <ul>
          <li><strong>Domain name:</strong> about $10 to $30 a year.</li>
          <li><strong>Hosting:</strong> often $15 to $25 a month if you paid for the build separately.</li>
          <li><strong>Maintenance:</strong> commonly <Ext href="https://webtacular.ca/guides/how-much-does-a-website-cost-in-canada/">$70 to $200 a month</Ext>. That often covers hosting, security, backups and light upkeep, but not the website itself.</li>
          <li><strong>Business email:</strong> around $9 to $11 per person a month for Google Workspace.</li>
          <li><strong>Tax:</strong> most prices you see are before GST/HST.</li>
        </ul>
        <h2>Which one makes sense?</h2>
        <p>
          Pay once if you have the cash, want to own the code, and are comfortable arranging hosting and updates. Choose a
          monthly plan if you would rather spread the cost and have someone else look after the site. We work through the
          three-year numbers in{' '}
          <Link to="/blog/monthly-website-plan-vs-paying-upfront">monthly plans compared with paying upfront</Link>.
        </p>
        <h2>Questions to ask before you pay</h2>
        <ol>
          <li>What will I have paid in total after one year and after three?</li>
          <li>Is the domain registered for my business, and can I take it with me?</li>
          <li>What happens to the website if I cancel?</li>
          <li>Which changes are included, and what do the others cost?</li>
        </ol>
      </>
    ),
  },
  {
    slug: 'monthly-website-plan-vs-paying-upfront',
    title: 'Monthly website plan or pay upfront? The three-year math',
    description:
      'A plain comparison of a monthly website plan and a one-time build over three years, including when paying upfront is the better deal.',
    published: '2026-12-28',
    updated: '2027-01-02',
    body: (
      <>
        <p>
          A monthly plan costs less to start and includes upkeep. A one-time build can cost less over several years,{' '}
          <strong>if</strong> you look after it yourself. We sell monthly plans, so here are the numbers for you to check.
        </p>
        <h2>Three years, side by side</h2>
        <table>
          <thead>
            <tr><th></th><th>Day one</th><th>After 3 years</th></tr>
          </thead>
          <tbody>
            <tr><td>Betaweb Basic</td><td>{money(basic.monthly)}</td><td>{money(basic.monthly * 36)}</td></tr>
            <tr><td>Betaweb Premium</td><td>{money(premium.monthly)}</td><td>{money(premium.monthly * 36)}</td></tr>
            <tr><td>One-time build, you maintain it</td><td>{money(2500)}</td><td>{money(2500 + 20 * 36 + 20 * 3)}</td></tr>
            <tr><td>One-time build with a care plan</td><td>{money(2500)}</td><td>{money(2500 + 100 * 36 + 20 * 3)}</td></tr>
          </tbody>
        </table>
        <p>
          Before tax. Our figures use our free setup offer. The one-time examples assume a $2,500 build and a $20-a-year domain, plus either $20 a month for
          hosting or a $100-a-month care plan that includes hosting. Put your own quotes in their place.
        </p>
        <h2>When paying upfront is better</h2>
        <ul>
          <li>You want to own the design and code from the start.</li>
          <li>Your content rarely changes, or someone on your team can update the site.</li>
          <li>You expect to keep the same website for many years.</li>
        </ul>
        <h2>When a monthly plan is better</h2>
        <ul>
          <li>You are starting out and want to keep your cash.</li>
          <li>You want hosting, security and small changes handled by one company.</li>
          <li>You want to be able to stop if it isn’t working for you.</li>
        </ul>
        <h2>The catch to check on any monthly plan</h2>
        <p>
          On most monthly plans, ours included, the website goes offline when you stop paying. Ask what
          you keep, and look for a minimum term. Twelve months is common. <Link to="/#pricing">Our plans</Link> are month to
          month. The conditions of our free setup offer are in{' '}
          <Link to="/terms">our terms</Link>.
        </p>
      </>
    ),
  },
  {
    slug: 'is-a-free-website-really-free',
    title: 'Is a “free” website really free? How these offers work',
    description:
      'Free website offers usually earn their money from hosting, commissions or upgrades. Here is how each kind works and seven questions to ask first.',
    published: '2026-12-28',
    updated: '2027-01-02',
    body: (
      <>
        <p>
          The build may be free, but a working website never is. Someone has to pay for the domain, the hosting and the time.
          With a “free website” offer, the useful question is <strong>how the company gets paid</strong>.
        </p>
        <h2>Three common ways it works</h2>
        <h3>1. You pay monthly for hosting</h3>
        <p>
          The design costs nothing, and you pay a monthly hosting fee for as long as the site is up. Hosting a small website
          usually costs far less than $50 a month, so a higher fee is really paying for the build and support. That can still
          be fair. It should simply be explained.
        </p>
        <h3>2. The host pays a commission</h3>
        <p>
          You buy a year or more of hosting through the designer’s link, and the hosting company pays the designer. Your first
          year may be cheap. Ask what the hosting costs when it renews.
        </p>
        <h3>3. The free version is a starting point</h3>
        <p>
          You get a basic site or a mockup, then pay for a template, extra pages, email or changes. Ask for the price of the
          website you actually need.
        </p>
        <h2>Seven questions to ask</h2>
        <ol>
          <li>What will I pay in total in the first year, with tax?</li>
          <li>Does the price go up after the first year?</li>
          <li>How long am I committed, and what does it cost to leave?</li>
          <li>Is the domain registered for my business?</li>
          <li>Can I move the website to another host?</li>
          <li>Which changes are included after launch?</li>
          <li>Who do I contact when something breaks?</li>
        </ol>
        <p>
          In Canada, advertising a price that people can’t actually get because of mandatory fees is known as{' '}
          <Ext href="https://competition-bureau.canada.ca/en/node/662">drip pricing</Ext>, and the Competition Bureau warns
          businesses against it.
        </p>
        <h2>How we answer them</h2>
        <p>
          We set your website up for free, and you pay {money(basic.monthly)} or {money(premium.monthly)} a month plus tax for
          hosting and maintenance. That monthly fee is how we get paid.
          The conditions of the free setup offer, domains and ownership are covered in{' '}
          <Link to="/terms">our terms</Link>.
        </p>
      </>
    ),
  },
  {
    slug: 'get-your-business-found-in-chatgpt',
    title: 'How to help ChatGPT and AI search find your business',
    description:
      'What actually helps ChatGPT, Google AI answers and other AI tools read your website, what an llms.txt file does, and what nobody can promise.',
    published: '2026-12-28',
    updated: '2026-12-28',
    body: (
      <>
        <p>
          AI tools can only mention what they can find and read. So the work is mostly good website basics: let their crawlers
          in, put the facts in plain text, and keep those facts the same everywhere. No one can guarantee a mention.
        </p>
        <h2>1. Let the search crawlers in</h2>
        <p>
          OpenAI uses a crawler called OAI-SearchBot for ChatGPT’s search results.{' '}
          <Ext href="https://developers.openai.com/api/docs/bots">Its documentation</Ext> says sites that block it won’t be
          shown in ChatGPT search answers. Check that your robots.txt file and your security settings don’t block it.
        </p>
        <h2>2. Put the facts in the page itself</h2>
        <p>
          Some websites are blank until a script runs, and not every crawler runs scripts. Your services, prices, location,
          hours and phone number should be real text in the page, not only inside an image or a PDF.
        </p>
        <h2>3. Answer the questions customers ask</h2>
        <p>
          Write down what people ask on the phone: what it costs, how long it takes, which areas you cover. Answer each one on
          your site in a sentence or two. This helps people first, and gives AI tools something clear to quote.
        </p>
        <h2>4. Mark up your business details</h2>
        <p>
          Structured data is a small block of code that labels your name, phone number, services and area for search engines.
          It should only say what visitors can also see on the page.
        </p>
        <h2>5. Keep your details the same everywhere</h2>
        <p>
          Your name, address and phone number should match on your website, Google Business Profile, Bing Places, social pages
          and directories. Real reviews on those profiles help people, and give AI tools more to go on.
        </p>
        <h2>Do you need an llms.txt file?</h2>
        <p>
          An llms.txt file is a plain summary of your website written for AI tools. It is quick to add and does no harm, so we
          include one on our Premium plan. Be careful with big claims, though.{' '}
          <Ext href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide">Google’s guide</Ext> says
          you don’t need one to appear in its AI results. The five steps above matter more.
        </p>
      </>
    ),
  },
  {
    slug: 'rank-on-google-in-your-city',
    title: 'How to rank on Google in your city: a small business checklist',
    description:
      'A practical local SEO checklist for Canadian small businesses: Google Business Profile, reviews, service pages, and what to avoid with city pages.',
    published: '2026-12-28',
    updated: '2026-12-28',
    body: (
      <>
        <p>
          When someone searches for “plumber near me”, Google shows a map and a list of websites. They work differently, and
          for most local businesses the map is the quicker win.
        </p>
        <h2>Start with your Google Business Profile</h2>
        <p>
          Google says local results are based mainly on{' '}
          <Ext href="https://support.google.com/business/answer/7091">relevance, distance and prominence</Ext>. You can’t
          change how far away a customer is, but you can work on the other two.
        </p>
        <ul>
          <li>Claim and verify your profile. It’s free.</li>
          <li>Choose the most accurate main category.</li>
          <li>Fill in your services, hours, phone number and website.</li>
          <li>Add real photos of your work, your team and your premises.</li>
          <li>Ask happy customers for a review, and reply to every one.</li>
        </ul>
        <h2>Then fix your website</h2>
        <ul>
          <li>Say what you do and where in your main heading and page title.</li>
          <li>Give each main service its own section or page.</li>
          <li>Show your phone number at the top, and make it tappable.</li>
          <li>Show finished jobs, with the neighbourhood or town if the customer agrees.</li>
          <li>Make sure it loads quickly on a phone.</li>
        </ul>
        <h2>Be careful with city pages</h2>
        <p>
          A common trick is to copy one page fifty times and change the city name. Google lists this as{' '}
          <Ext href="https://developers.google.com/search/docs/essentials/spam-policies">doorway abuse</Ext>, and it can push
          your whole site down. Make a page for a city only when you have something real to say about it: jobs done there,
          local photos, reviews, prices or rules that differ.
        </p>
        <h2>Get mentioned by real local sites</h2>
        <p>
          Join your chamber of commerce or business improvement area, ask suppliers to list you, and sponsor a local team or
          event. A few genuine local links are worth more than hundreds of bought ones.
        </p>
        <h2>Measure it</h2>
        <p>
          Google Search Console is free and shows which searches bring people to your site. Check it once a month. New sites
          often take several months to settle, so judge the trend and not a single week.
        </p>
      </>
    ),
  },
  {
    slug: 'change-website-without-losing-google-ranking',
    title: 'How to change your website without losing your Google ranking',
    description:
      'A step-by-step plan for redesigning or moving a small business website: what to save, how redirects work, and how to protect your email.',
    published: '2026-12-28',
    updated: '2026-12-28',
    body: (
      <>
        <p>
          Most ranking losses after a redesign come from pages that disappear or change address without a redirect. Most email
          outages come from changing domain settings without copying the mail records. Both are avoidable.
        </p>
        <h2>Before you start</h2>
        <ol>
          <li>List every page on your current site. Your sitemap or Search Console will help.</li>
          <li>Note which pages bring in visitors and enquiries. Keep those, and improve them.</li>
          <li>Save your text, photos and reviews somewhere you control.</li>
          <li>Find out who holds your domain name, and get access to it.</li>
        </ol>
        <h2>While building the new site</h2>
        <ul>
          <li>Keep the same page addresses where you can.</li>
          <li>Where an address changes, plan a permanent redirect to the closest matching page.</li>
          <li>Don’t send every old page to the homepage. It confuses visitors, and Google may ignore it.</li>
          <li>Keep the titles and headings that already work.</li>
        </ul>
        <h2>On launch day</h2>
        <ol>
          <li><strong>Copy your email records first.</strong> These are the MX, SPF, DKIM and DMARC records on your domain. If they are missing after a move, your email stops or lands in spam.</li>
          <li>Switch the domain over, then test the old addresses to see that each one redirects.</li>
          <li>Check that the new site isn’t still hidden from search engines by a leftover test setting.</li>
          <li>Send a test message through every form.</li>
          <li>Submit the new sitemap in Search Console.</li>
        </ol>
        <h2>Afterwards</h2>
        <p>
          Some movement in the first few weeks is normal.{' '}
          <Ext href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes">Google’s guide to site moves</Ext>{' '}
          recommends keeping redirects in place for as long as possible, generally at least a year. Don’t cancel your old
          hosting until you have checked that everything has moved.
        </p>
        <p>
          We handle these steps when we <Link to="/#pricing">replace an existing website</Link>.
        </p>
      </>
    ),
  },
]

export const findPost = (slug?: string) => posts.find((p) => p.slug === slug)

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })
