import { Check, Container, Reveal } from './ui'

// We promise these on every launch, so only list checks we really do.
const checks: [string, string][] = [
  ['Phones, tablets and computers', 'We open every page on each size and fix anything that looks off.'],
  ['Your contact form', 'We send a test through it and make sure it reaches your inbox.'],
  ['Your details', 'Phone number, address, hours and services, checked against what you gave us.'],
  ['Speed', 'We test it with Google PageSpeed, because people leave slow websites.'],
  ['Every link and button', 'We click them all, so your customers never hit a dead end.'],
  ['Security and Google', 'The browser padlock is on, and Google can find and read your pages.'],
]

export default function Checks() {
  return (
    <section id="checks" className="pt-24 sm:pt-32">
      <Container className="grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <h2 className="max-w-[14ch] text-[clamp(2rem,3.6vw,3.125rem)] font-medium leading-[1.05] tracking-[-0.035em]">
            Checked before anyone sees it.
          </h2>
          <p className="mt-6 max-w-[34ch] text-[17px] leading-relaxed text-ink/60">
            Every website goes through this list before launch, on both plans.
          </p>
        </Reveal>
        <Reveal delay={100} className="lg:col-span-8">
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {checks.map(([name, how]) => (
              <li key={name} className="flex gap-4">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-signal">
                  <Check className="size-3.5" />
                </span>
                <div>
                  <h3 className="text-[17px] font-medium tracking-[-0.02em]">{name}</h3>
                  <p className="mt-1.5 max-w-[40ch] text-[15.5px] leading-relaxed text-ink/65">{how}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  )
}
