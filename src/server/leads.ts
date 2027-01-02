import { leadSummary, type Lead } from '../lib/lead.js'

export type SendLead = (lead: Lead) => Promise<void>

type MailSettings = { key: string; to: string; from: string }

function mailSettings(env: NodeJS.ProcessEnv): MailSettings | null {
  const key = env.RESEND_API_KEY?.trim()
  const to = env.LEADS_TO?.trim()
  if (!key || !to) return null
  // Resend's shared test sender only delivers to the address that owns the Resend account.
  const from = env.LEADS_FROM?.trim() || 'Betaweb Website <onboarding@resend.dev>'
  return { key, to, from }
}

/** Returns the function that emails a lead to us, or null when Resend is not set up. */
export function getLeadSender(env: NodeJS.ProcessEnv = process.env): SendLead | null {
  const settings = mailSettings(env)
  return settings && ((lead) => emailLead(settings, lead))
}

/** Emails us a plain note. Returns false when Resend is not set up. */
export async function emailOwner(subject: string, text: string, env: NodeJS.ProcessEnv = process.env): Promise<boolean> {
  const settings = mailSettings(env)
  if (!settings) return false
  await send(settings, { subject, text })
  return true
}

function emailLead(settings: MailSettings, lead: Lead) {
  return send(settings, {
    subject: `New lead: ${lead.name}, ${lead.businessName || lead.businessType}`,
    text: `${leadSummary(lead)}\n\nCall them today.`,
    ...(lead.email ? { reply_to: lead.email } : {}),
  })
}

async function send({ key, to, from }: MailSettings, mail: { subject: string; text: string; reply_to?: string }) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: [to],
      ...mail,
      subject: mail.subject.replace(/\s+/g, ' ').slice(0, 200),
    }),
    signal: AbortSignal.timeout(8000),
  })
  if (!res.ok) throw new Error(`Resend answered ${res.status}: ${(await res.text()).slice(0, 300)}`)
}
