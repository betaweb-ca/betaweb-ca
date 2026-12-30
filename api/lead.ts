import { checkLead } from '../src/lib/lead.js'
import { getLeadSender, type SendLead } from '../src/server/leads.js'

/**
 * POST /api/lead emails a "Get started" enquiry to us.
 * It only answers ok when Resend accepted the email, so the page can offer WhatsApp otherwise.
 */
export async function handleLead(request: Request, send: SendLead | null = getLeadSender()): Promise<Response> {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null
  if (!body || typeof body !== 'object') return Response.json({ error: 'invalid_request' }, { status: 400 })

  // Hidden field that people never see. Bots fill it in, so pretend it worked.
  if (body.website) return Response.json({ ok: true })

  const { lead, errors } = checkLead(body)
  if (Object.keys(errors).length > 0) return Response.json({ error: 'invalid_fields', fields: errors }, { status: 400 })
  if (!send) return Response.json({ error: 'not_configured' }, { status: 503 })

  try {
    await send(lead)
  } catch (error) {
    console.error('[lead] Could not email the lead', error)
    return Response.json({ error: 'not_delivered' }, { status: 502 })
  }
  return Response.json({ ok: true })
}

export async function POST(request: Request): Promise<Response> {
  return handleLead(request)
}
