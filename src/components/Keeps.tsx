import { Reveal } from './ui'

const keeps: [string, string][] = [
  ['Your domain', 'Registered for your business. We transfer it to you when you ask, once your account is paid up.'],
  ['Your content', 'Your logo, words and photos are always yours. Ask for a copy within 30 days of leaving.'],
  ['Your mailbox', 'On Premium, we hand over the email account or help you export your messages.'],
  ['The website itself', 'The design and code stay with us and the site goes offline, unless you ask for a buyout quote.'],
]

export default function Keeps() {
  return (
    <Reveal className="mt-16 grid gap-8 border-t border-ink/15 pt-12 lg:grid-cols-12">
      <h2 className="max-w-[16ch] text-[clamp(1.75rem,2.6vw,2.4rem)] font-medium leading-[1.05] tracking-[-0.04em] lg:col-span-4">
        What you keep if you leave
      </h2>
      <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8">
        {keeps.map(([k, v]) => (
          <div key={k}>
            <dt className="text-[17px] font-medium tracking-[-0.02em]">{k}</dt>
            <dd className="mt-2 max-w-[44ch] text-[15.5px] leading-relaxed text-ink/65">{v}</dd>
          </div>
        ))}
      </dl>
    </Reveal>
  )
}
