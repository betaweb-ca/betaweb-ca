import { PLANS } from '../lib/plans'

const { basic, premium } = PLANS

/** `top` questions also show on the homepage. */
export type Faq = { q: string; a: string; top?: boolean }

/** Questions on /faq. Also published there as structured data, and in llms.txt. */
export const faqs: Faq[] = [
  {
    q: 'How do I get started?',
    top: true,
    a: 'Fill in the short form on our Get started page. We call you the same business day, or the next one if it is after 6 p.m. or a weekend. You don’t pay anything until you are ready to go ahead.',
  },
  {
    q: 'What happens on the call?',
    a: 'We start with one friendly call to hear what you need. If it’s not for you, that’s completely fine and we’ll leave it there.',
  },
  {
    q: 'How much does a website cost with Betaweb?',
    top: true,
    a: `We build it free, then it’s $${basic.monthly} a month for Basic (up to ${basic.pages} pages) or $${premium.monthly} a month for Premium (up to ${premium.pages} pages). That covers your domain, hosting and small changes. Prices are in Canadian dollars, plus GST/HST.`,
  },
  {
    q: 'Why do you build it free?',
    a: 'A big bill upfront stops a lot of small businesses from getting a good website. So we don’t send one. We build it free, and the monthly plan is how we get paid.',
  },
  {
    q: 'Can I cancel any time?',
    top: true,
    a: 'Yes. Plans are month to month and you can cancel online. Your website stays up until the end of the month you have paid for, then goes offline. Your logo, text and photos are always yours, and your domain can move with you. The design and code stay with us, and you can ask for a quote to buy the website. The full details are in our Website Plan Terms.',
  },
  {
    q: 'What do you need from me?',
    a: 'A short form, a call of about 30 minutes, and your logo and photos if you have them. After that, you look at the design, tell us what to change and say when to go live.',
  },
  {
    q: 'What is the difference between Basic and Premium?',
    a: 'Both include a custom design, your domain, hosting, security and small changes. Premium adds two more pages, your own email address such as info@yourbusiness.ca, and a fuller setup for Google and AI search. That means business details labelled for search engines, a sitemap sent to Google, link previews and a summary file for AI tools.',
  },
  {
    q: 'Do you look after my domain name?',
    a: 'Yes. We register it for your business and renew it while you are on a plan. If you already own a domain, it stays in your account and we connect it.',
  },
  {
    q: 'What counts as a small change?',
    a: 'Updates to pages you already have, such as text, photos, prices or opening hours. For new pages, new features or a redesign, we give you a price first and you decide.',
  },
  {
    q: 'Do I get a business email address?',
    a: 'Premium includes one mailbox at your own domain, which you can use on your phone and computer. On Basic, your website’s enquiries go to the email address you already use.',
  },
  {
    q: 'How will I know when someone contacts me?',
    a: 'Every website has a contact form that alerts you when someone fills it in. You reply to the customer directly.',
  },
  {
    q: 'Will my website show up on Google?',
    a: 'We build every page so Google can read it, with clear titles, headings and fast loading. Where you rank also depends on your competition, your reviews and your Google Business Profile, so we can’t promise a position. We do give you a strong start.',
  },
  {
    q: 'Can ChatGPT and other AI tools find my business?',
    a: 'We can make it much easier for them. On Premium, we let AI search tools read your website, label your business details and add a short summary file written for them. Whether they mention you is up to them.',
  },
  {
    q: 'How soon will I see my website?',
    top: true,
    a: 'You see your website within 3 business days of signing up and sending us your details. You tell us what to change, and we launch once you’re happy.',
  },
  {
    q: 'What if I don’t have content or photos yet?',
    a: 'No problem. We’ll help you shape your content and find stock imagery that fits your brand.',
  },
  {
    q: 'I already have a website. Can you replace it?',
    a: 'Yes. We move your content across, connect your existing domain, and redirect your old page addresses to the new ones so links and search results keep working.',
  },
  {
    q: 'Do you only work with businesses near you?',
    a: 'No. We are based in Ontario and work with businesses anywhere in Canada, by phone, video call and WhatsApp.',
  },
  {
    q: 'Do you take on bigger projects?',
    a: 'Yes. We build online stores, web apps and custom software, like the Shopify store we built for Alphanix. Those are quoted per project after a free intro call.',
  },
  {
    q: 'How do I pay?',
    a: 'After we have talked and you are ready to go ahead, you pay your first month securely through Stripe. It then renews monthly. For custom work we send you an invoice or payment link.',
  },
]
