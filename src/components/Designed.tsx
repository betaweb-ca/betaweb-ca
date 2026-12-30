import { ButtonLink, Check, Container, Plus, Reveal } from './ui'

const rows: [string, string][] = [
  ['Starts with a prompt', 'Starts with a conversation about your business'],
  ['Looks like the next business’s website', 'Designed for you, around your brand and your customers'],
  ['Filled with generic words and pictures', 'Uses your story, your services and your photos'],
  ['You take what it gives you', 'You see the design first and tell us what to change'],
]

export default function Designed() {
  return (
    <section id="designed" className="pb-20 sm:pb-28">
      <Container>
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="max-w-[18ch] text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.04em] lg:col-span-7">
            Real designers. <span className="whitespace-nowrap">No AI slop.</span>
          </h2>
          <p className="max-w-[44ch] text-[17px] leading-relaxed text-ink/65 lg:col-span-5">
            Anyone can get a website out of an AI tool in two hours, and it shows. Our designers make yours for your business, with
            your input and your preferences.
          </p>
        </Reveal>
        <Reveal delay={100} className="mt-12 grid gap-3 lg:grid-cols-2">
          <div className="rounded-[24px] bg-bone p-6 sm:p-9">
            <h3 className="text-[19px] font-medium tracking-[-0.025em] text-ink/65">A two-hour AI website</h3>
            <ul className="mt-6 grid gap-4">
              {rows.map(([them]) => (
                <li key={them} className="flex gap-3.5 text-[17px] leading-snug text-ink/65">
                  <Plus className="mt-1 size-4 shrink-0 rotate-45" />
                  {them}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[24px] bg-ink p-6 text-paper sm:p-9">
            <h3 className="text-[19px] font-medium tracking-[-0.025em] text-signal">Your Betaweb website</h3>
            <ul className="mt-6 grid gap-4">
              {rows.map(([, us]) => (
                <li key={us} className="flex gap-3.5 text-[17px] leading-snug">
                  <Check className="mt-1 size-4 shrink-0 text-signal" />
                  {us}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <ButtonLink href="/get-started" className="mt-8">
          Tell us about your business
        </ButtonLink>
      </Container>
    </section>
  )
}
