import { useEffect } from 'react'
import { Link } from 'react-router'
import { Container, Logo, TextLink } from '../components/ui'
import { EMAIL, PLAN, WHATSAPP_DISPLAY } from '../lib/site'

// When these terms change, update this date and TERMS_VERSION in src/server/minimum-term.ts.
const UPDATED = 'December 22, 2026'
const total = PLAN.monthly * PLAN.minimumMonths

const keyTerms: [string, string][] = [
  ['Price', `$${PLAN.monthly} CAD a month, plus tax if it applies`],
  ['Minimum term', `${PLAN.minimumMonths} months ($${total} CAD in total), billed monthly`],
  ['After that', 'Renews monthly until you cancel'],
  ['Cancelling', `Any time, online. Your plan ends once the ${PLAN.minimumMonths} months are complete, or at the end of the current paid month if they already are`],
  ['Exit fee', 'None'],
]

const sections: [string, string[]][] = [
  ['About these terms', [
    'These terms are an agreement between BetaWeb Technologies Inc. (“Betaweb”, “we”) and the business that subscribes to the Website Plan (“you”). You accept them when you subscribe.',
    'The plan is sold for business use. By subscribing you confirm that you are buying for a business and are allowed to accept these terms on its behalf.',
  ]],
  ['What you get', [
    'The plan includes a custom website design and build, hosting, SSL security, one domain name, an SEO-ready setup, a contact form, ongoing small edits and updates, and support. The design stage includes two rounds of revisions.',
    'Larger work, such as an online store, new features or custom software, is quoted separately and starts only after you approve the price. Launch dates we give are estimates.',
  ]],
  ['What we need from you', [
    'Please send content, feedback and approvals in reasonable time, and keep your contact and payment details current. Waiting on these can delay your launch, but does not pause billing.',
  ]],
  ['Payment', [
    `The plan costs $${PLAN.monthly} CAD a month. You authorize us to charge your payment method through Stripe on the day you subscribe and every month after that until the plan ends. Taxes are added where we must charge them.`,
  ]],
  ['Minimum term', [
    `The plan has a minimum term of ${PLAN.minimumMonths} months from the day you subscribe. You agree to pay for all ${PLAN.minimumMonths} months, a total of $${total} CAD plus any tax, in monthly payments. This lets us spread the cost of designing and building your website, your domain and your hosting instead of charging a setup fee.`,
    'After the minimum term, the plan renews one month at a time until you cancel.',
  ]],
  ['Cancelling', [
    `You can cancel any time from Stripe’s billing page, which is linked from our Existing Clients page, or by emailing ${EMAIL}.`,
    `If you cancel during the first ${PLAN.minimumMonths} months, your plan stays active, and monthly payments continue, until those ${PLAN.minimumMonths} months are complete. Stripe may first show an earlier end date. We then correct it to the end of the minimum term. There is no extra cancellation fee.`,
    'If you cancel after the minimum term, your plan ends at the end of the month you have paid for.',
  ]],
  ['Refunds', [
    'Payments are not refundable, except as these terms or the law require.',
    'If we seriously fail to deliver the plan and do not fix it within 30 days of you telling us in writing, you may end the plan straight away, even during the minimum term. You will owe no further monthly payments, and we will refund the unused part of the month you have paid for.',
  ]],
  ['Late or failed payments', [
    'If a payment fails, Stripe may try it again and we will ask you to update your payment method. If it is still unpaid after at least 7 days’ notice, we may pause your website and our work until it is paid. Pausing does not cancel the plan or the payments left in the minimum term.',
  ]],
  ['Price changes', [
    'We will not raise your price during the minimum term. After that, we will give you at least 30 days’ notice by email, and you can cancel before the new price starts.',
  ]],
  ['Ownership', [
    'Your name, logo, text, images and other materials stay yours. You give us permission to use them to build, host and support your website.',
    'We own the website’s design, code and tools, and you may use them for your website while your plan is active. If you want to keep the website itself after your plan ends, ask us for a buyout quote.',
    'We register your domain name for your business. Once any amounts owing are paid, we will transfer it to you when you ask. For 30 days after your plan ends you can also ask for a copy of your text and images.',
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
    'We may end the plan if you seriously break these terms and do not fix it within 14 days of our written notice. Payments left in the minimum term are then still owed.',
    'We may also end the plan for any other reason with 30 days’ notice. In that case you will owe nothing for the months after it ends.',
  ]],
  ['Changes to these terms', [
    'We may update these terms, and will email you at least 30 days before a change that matters to you. If you do not agree, you can cancel before it takes effect. A change that reduces your rights will not apply to you during your minimum term unless the law requires it.',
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
  useEffect(() => {
    document.title = 'Website Plan Terms | Betaweb'
  }, [])

  return (
    <div className="min-h-svh pb-24">
      <Container className="flex h-[72px] items-center justify-between gap-4">
        <Link to="/" aria-label="Betaweb home">
          <Logo />
        </Link>
        <TextLink href="/">Back to site</TextLink>
      </Container>
      <main id="main">
        <Container className="pt-12 sm:pt-16">
          <div className="max-w-[68ch]">
            <h1 className="text-[clamp(2rem,3.6vw,3.125rem)] font-medium leading-[1.05] tracking-[-0.035em]">
              Website Plan Terms
            </h1>
            <p className="mt-4 text-[15px] text-ink/60">Last updated {UPDATED}</p>

            <dl className="mt-10 rounded-[20px] bg-bone px-6 py-2">
              {keyTerms.map(([k, v]) => (
                <div key={k} className="grid gap-1 border-b border-ink/12 py-4 last:border-0 sm:grid-cols-[9rem_1fr]">
                  <dt className="text-[15px] font-medium">{k}</dt>
                  <dd className="text-[15.5px] leading-relaxed text-ink/75">{v}</dd>
                </div>
              ))}
            </dl>

            {sections.map(([title, paragraphs], i) => (
              <section key={title} className="mt-9">
                <h2 className="text-[19px] font-medium tracking-[-0.02em]">
                  {i + 1}. {title}
                </h2>
                {paragraphs.map((text) => (
                  <p key={text} className="mt-3 text-[16px] leading-[1.65] text-ink/70">
                    {text}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </Container>
      </main>
    </div>
  )
}
