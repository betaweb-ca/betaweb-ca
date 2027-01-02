import LegalPage from '../components/LegalPage'
import { PLANS, SETUP_FEE, SETUP_MONTHS } from '../lib/plans'
import { EMAIL, WHATSAPP_DISPLAY } from '../lib/site'

// When these terms change, update this date and TERMS_VERSION in src/lib/plans.ts.
const UPDATED = 'January 2, 2027'
const { basic, premium } = PLANS

const keyTerms: [string, string][] = [
  ['Price', `Basic $${basic.monthly} CAD a month, Premium $${premium.monthly} CAD a month, plus GST/HST`],
  ['Setup fee', `$${SETUP_FEE} CAD plus GST/HST, once. Waived if you stay ${SETUP_MONTHS} months`],
  ['Contract', 'Month to month'],
  ['Cancelling', 'Any time, online. Your plan ends at the end of the month you have paid for'],
  ['Leaving early', `If we waived your setup fee and you leave within ${SETUP_MONTHS} months, the $${SETUP_FEE} is due. Nothing else is`],
]

const sections: [string, string[]][] = [
  ['About these terms', [
    'These terms are an agreement between BetaWeb Technologies Inc. (“Betaweb”, “we”) and the business that subscribes to the Website Plan (“you”). You accept them when you subscribe.',
    'The plan is sold for business use. By subscribing you confirm that you are buying for a business and are allowed to accept these terms on its behalf.',
  ]],
  ['What you get', [
    `Both plans include a custom website design and build, hosting, SSL security, one domain name, a basic SEO setup, a contact form, minor changes and support. The Basic plan covers up to ${basic.pages} pages and the Premium plan up to ${premium.pages}. The design stage includes two rounds of revisions.`,
    'The Premium plan also includes one mailbox at your domain and the search and AI setup listed on our pricing page. That setup helps search engines and AI tools read your website. It does not guarantee that they will show or recommend it.',
    'Minor changes are small updates to pages you already have, such as text, photos, prices or opening hours. New pages, new features and redesigns are not minor changes.',
    'Larger work, such as an online store, new features or custom software, is quoted separately and starts only after you approve the price. Your first preview will be ready within 3 business days of you subscribing and sending us the details we ask for. Launch dates we give are estimates.',
  ]],
  ['What we need from you', [
    'Please send content, feedback and approvals in reasonable time, and keep your contact and payment details current. Waiting on these can delay your launch, but does not pause billing.',
  ]],
  ['Payment', [
    `The Basic plan costs $${basic.monthly} CAD a month and the Premium plan $${premium.monthly} CAD a month. You authorize us to charge your payment method through Stripe on the day you subscribe and every month after that until the plan ends. GST/HST and any other tax we must charge are added to that price.`,
  ]],
  ['Setup fee', [
    `Setting up your website costs $${SETUP_FEE} CAD plus tax, once. This covers the design, the build and the first year of your domain name. When you subscribe, you choose to pay it then or to have us waive it.`,
    `We waive it as an offer for clients who stay at least ${SETUP_MONTHS} months from the day they subscribe. You can still cancel at any time. If your plan ends before ${SETUP_MONTHS} months because you cancel, because payments stay unpaid, or because you seriously break these terms, the setup fee becomes due. We will send you an invoice, payable within 14 days.`,
    'You do not owe a waived setup fee if we end the plan for any other reason, or if you end it because we seriously failed to deliver it, as described under “Refunds”.',
    'If you subscribed before January 2, 2027, this section does not apply to you.',
  ]],
  ['Contract length', [
    'Your plan runs month to month and renews each month until you cancel. If we waived your setup fee, the “Setup fee” section explains what is due if you leave early.',
    'If you subscribed before December 28, 2026, the minimum term you agreed to then still applies unless we tell you otherwise.',
  ]],
  ['Cancelling', [
    `You can cancel any time from Stripe’s billing page, which is linked from our Existing Clients page, or by emailing ${EMAIL}.`,
    'Your plan ends at the end of the month you have paid for. Your website goes offline then, unless you have bought it from us.',
  ]],
  ['Refunds', [
    'Payments are not refundable, except as these terms or the law require.',
    'If we seriously fail to deliver the plan and do not fix it within 30 days of you telling us in writing, you may end the plan straight away. You will owe no further monthly payments, and we will refund the unused part of the month you have paid for. If we never delivered your website, we will also refund any setup fee you paid.',
  ]],
  ['Late or failed payments', [
    'If a payment fails, Stripe may try it again and we will ask you to update your payment method. If it is still unpaid after at least 7 days’ notice, we may pause your website and our work until it is paid. Pausing does not cancel the plan.',
  ]],
  ['Price changes', [
    'We will give you at least 30 days’ notice of a price increase by email, and you can cancel before the new price starts.',
  ]],
  ['Ownership', [
    'Your name, logo, text, images and other materials stay yours. You give us permission to use them to build, host and support your website.',
    'We own the website’s design, code and tools, and you may use them for your website while your plan is active. If you want to keep the website itself after your plan ends, ask us for a buyout quote.',
    `We register your domain name for your business and renew it while your plan is active. We will transfer it to you when you ask, once you have been on a plan for ${SETUP_MONTHS} months or have paid the setup fee, and any other amounts owing are paid. A domain you already owned always stays yours.`,
    'If you subscribed before January 2, 2027, we will transfer your domain when you ask, once any amounts owing are paid.',
    'For 30 days after your plan ends you can also ask for a copy of your text and images.',
    'If your plan includes a mailbox, ask us within the same 30 days to hand over the account or help you export your messages. After a handover, you pay the email provider directly.',
  ]],
  ['Acceptable use', [
    'You are responsible for the materials you give us and for having the right to use them. Your website must not be used for anything unlawful, deceptive, infringing or harmful, or to send spam or malware. We may remove content or pause a website that breaks this rule, and will tell you when we do.',
  ]],
  ['Other companies’ services', [
    'We rely on other companies for hosting, domains, payments and similar services. We are not responsible for outages or changes they cause, but we will take reasonable steps to restore your website.',
  ]],
  ['Showing our work', [
    'We may show your website and business name in our portfolio. Email us if you would rather we did not.',
  ]],
  ['No guarantees', [
    'We will provide the plan with reasonable care and skill. Apart from that, it is provided “as is”. We do not promise that your website will never be interrupted or have errors, or that it will reach a particular search ranking, number of visitors or level of sales.',
  ]],
  ['Limits on liability', [
    'Neither of us is responsible to the other for indirect losses, or for lost profits, sales or data.',
    'The most either of us can owe the other in connection with the plan is the amount you paid us in the 12 months before the claim. This does not limit the plan fees you owe, your responsibility under “Claims by others”, or liability for fraud, gross negligence, deliberate wrongdoing or anything else the law does not allow us to limit.',
  ]],
  ['Claims by others', [
    'If someone makes a claim against us because of materials you gave us, or because you used your website in a way that breaks these terms or the law, you will cover our reasonable losses and legal costs from that claim.',
  ]],
  ['If we end the plan', [
    'We may end the plan if you seriously break these terms and do not fix it within 14 days of our written notice.',
    'We may also end the plan for any other reason with 30 days’ notice. In that case you will owe nothing for the months after it ends.',
  ]],
  ['Changes to these terms', [
    'We may update these terms, and will email you at least 30 days before a change that matters to you. If you do not agree, you can cancel before it takes effect.',
  ]],
  ['Law and disputes', [
    'If something goes wrong, contact us first. We will both try to settle it in good faith for 30 days before starting a claim. These terms are governed by the laws of Ontario and the laws of Canada that apply there, and disputes go to the courts of Ontario.',
    'Nothing in these terms takes away rights that the law says cannot be waived, including any consumer protection rights that apply to you.',
  ]],
  ['General', [
    'These terms and any quote you approve are the whole agreement about the plan. If one part cannot be enforced, the rest still applies. Neither of us is responsible for delays caused by events outside our reasonable control, though amounts already due must still be paid. We may transfer this agreement as part of a sale of our business.',
  ]],
  ['Contact', [`BetaWeb Technologies Inc. · ${EMAIL} · ${WHATSAPP_DISPLAY}`]],
]

export default function Terms() {
  return <LegalPage title="Website Plan Terms" updated={UPDATED} summary={keyTerms} sections={sections} />
}
