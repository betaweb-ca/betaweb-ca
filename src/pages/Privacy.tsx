import LegalPage from '../components/LegalPage'
import { EMAIL, WHATSAPP_DISPLAY } from '../lib/site'

const sections: [string, string[]][] = [
  ['Who we are', [
    `BetaWeb Technologies Inc. (“Betaweb”, “we”) is a web design company in Ontario, Canada. This policy explains what personal information we collect through this website and our services, and what we do with it. Our privacy contact is ${EMAIL}.`,
  ]],
  ['What we collect', [
    'When you subscribe or pay an invoice: your name, email, phone number, business name, billing address, tax number if you give one, and your payment history. Stripe collects your card details directly. We never see or store your full card number.',
    'When you fill in our Get started form: your name, phone number, type of business, what you need the website for, the plan you are considering and, if you give them, your business name and email. It is emailed to us so we can call you.',
    'When you contact us: whatever you send by WhatsApp or email. The contact form on our homepage does not save anything. It opens WhatsApp with your message filled in, and nothing is sent until you press send there.',
    'While we build and support your website: the content, access details and other materials you give us.',
    'When you visit this website: our hosting company records basic technical information, such as your IP address, browser and the pages requested, to run and protect the site.',
  ]],
  ['Why we use it', [
    'We use this information to provide and support your website, take payments and send receipts, reply to you, prevent fraud, and meet legal, tax and accounting duties. We do not sell it, and we do not use it for advertising.',
    'We rely on your consent, which you give by providing the information for these purposes. You can withdraw it at any time, though we may then be unable to provide the service, and we must still keep some records by law.',
  ]],
  ['Who we share it with', [
    'We share information only with companies that help us run our business, and only what they need: Stripe for payments, billing and fraud prevention; Vercel for hosting this website; Resend for emailing Get started forms to us; Meta for WhatsApp messages; Google for email and the fonts on this website; and domain, hosting and email providers for client websites.',
    'We may also share it with our professional advisers, when the law requires it, or with a buyer if our business is sold, who would have to protect it in the same way.',
  ]],
  ['Where it is kept', [
    'Some of these companies store or process information outside your province and outside Canada, including in the United States. It may be available to courts and authorities there under their laws.',
  ]],
  ['How long we keep it', [
    'We keep information for as long as you are a client and then only as long as we need it for the purposes above. Billing and tax records are generally kept for at least six years. Messages from people who do not become clients are deleted when we no longer need them.',
  ]],
  ['Cookies', [
    'This website does not use advertising or analytics cookies. Stripe’s checkout and billing pages use their own cookies, which are covered by Stripe’s privacy policy.',
  ]],
  ['How we protect it', [
    'Our website and payments use encrypted connections, and access to client information is limited to people who need it. No system is perfectly secure. If a breach creates a real risk of significant harm to you, we will tell you and the authorities as the law requires.',
  ]],
  ['Visitors to our clients’ websites', [
    'When someone uses a website we host for a client, that client decides what information is collected and why. Please contact that business first. We handle that information only to provide our service to them.',
  ]],
  ['Your choices', [
    `You can ask to see, correct or delete the personal information we hold about you, or ask how it is used. Email ${EMAIL} and we will reply within 30 days. We may need to confirm who you are first.`,
    'If you are not satisfied with our answer, you can contact the Office of the Privacy Commissioner of Canada at priv.gc.ca, or the privacy regulator in your province.',
  ]],
  ['Changes', [
    'If we change this policy, we will post the new version here with a new date, and email current clients about any important change.',
  ]],
  ['Contact', [`BetaWeb Technologies Inc. · ${EMAIL} · ${WHATSAPP_DISPLAY}`]],
]

export default function Privacy() {
  return <LegalPage title="Privacy Policy" updated="December 29, 2026" sections={sections} />
}
