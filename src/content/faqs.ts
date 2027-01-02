import { PLANS, SETUP_FEE } from '../lib/plans'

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
    q: 'Will you keep calling me?',
    a: 'No. You get one discovery call, where we explain what we do and hear what you need. If it is not for you, we won’t keep calling.',
  },
  {
    q: 'How much does a website cost with Betaweb?',
    top: true,
    a: `The Basic plan is $${basic.monthly} a month for up to ${basic.pages} pages. The Premium plan is $${premium.monthly} a month for up to ${premium.pages} pages. The $${SETUP_FEE} setup fee is waived (terms apply). Prices are in Canadian dollars, plus GST/HST.`,
  },
  {
    q: 'Why is the setup free?',
    a: `We would rather build a long relationship than ask for a big payment on day one. So we design and build your website and cover the first year of your domain, and you pay for hosting and maintenance. The offer is covered in our Website Plan Terms.`,
  },
  {
    q: 'What do you need from me?',
    a: 'A short form, a call of about 30 minutes, and your logo and photos if you have them. After that, you look at the design, tell us what to change and say when to go live.',
  },
  {
    q: 'What is the difference between Basic and Premium?',
    a: `Both include design, hosting, your domain name, SSL security, minor changes and a basic SEO setup. Premium adds two more pages, a custom mailbox such as info@yourbusiness.ca, and a fuller setup for Google, ChatGPT and other AI tools.`,
  },
  {
    q: 'Is there a long-term contract?',
    a: `Plans are month to month and you can cancel online. Free setup has its own conditions, which are in our Website Plan Terms and shown again before you pay.`,
  },
  {
    q: 'What happens to my website if I cancel?',
    a: 'It stays online until the end of the month you have paid for. Your logo, text and photos are always yours. Our Website Plan Terms explain how domains, mailboxes and the website itself are handled.',
  },
  {
    q: 'Do you look after my domain name?',
    a: 'Yes. We register it for your business, cover the first year as part of setup, and renew it while you are on a plan. If you already own a domain, it stays in your account and we connect it. Our Website Plan Terms explain transfers.',
  },
  {
    q: 'What counts as a minor change?',
    a: 'Small updates to pages you already have, such as text, photos, prices or opening hours. New pages, new features and redesigns are quoted first, so you always know the price before we start.',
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
    a: 'We build every page so Google can read it, with clear titles, headings and fast loading. Nobody can honestly promise a ranking. Your competition, your reviews and your Google Business Profile matter too.',
  },
  {
    q: 'Can ChatGPT and other AI tools find my business?',
    a: 'On Premium, we let AI search crawlers in, mark up your business details and add an llms.txt file that summarizes your business. This makes your website easier for AI tools to read. It does not guarantee they will mention you.',
  },
  {
    q: 'How long until my website is live?',
    top: true,
    a: 'Your preview is live within 3 business days of signing up and sending us your details. You tell us what to change, and we launch once you approve it.',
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
