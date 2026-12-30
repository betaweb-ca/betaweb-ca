import { leadSummary, type Lead } from '../lib/lead.js'

export type SendLead = (lead: Lead) => Promise<void>

/** Returns the function that emails a lead to us, or null when Resend is not set up. */
export function getLeadSender(env: NodeJS.ProcessEnv = process.env): SendLead | null {
  const key = env.RESEND_API_KEY?.trim()
  const to = env.LEADS_TO?.trim()
  if (!key || !to) return null
  // Resend's shared test sender only delivers to the address that owns the Resend account.
  const from = env.LEADS_FROM?.trim() || 'Betaweb Website <onboarding@resend.dev>'
  return (lead) => emailLead({ key, to, from }, lead)
}

async function emailLead({ key, to, from }: { key: string; to: string; from: string }, lead: Lead) {
  const oneLine = (s: string) => s.replace(/\s+/g, ' ')
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: [to],
      subject: oneLine(`New lead: ${lead.name}, ${lead.businessName || lead.businessType}`).slice(0, 200),
      text: `${leadSummary(lead)}\n\nCall them today.`,
      ...(lead.email ? { reply_to: lead.email } : {}),
    }),
    signal: AbortSignal.timeout(8000),
  })
  if (!res.ok) throw new Error(`Resend answered ${res.status}: ${(await res.text()).slice(0, 300)}`)
}
