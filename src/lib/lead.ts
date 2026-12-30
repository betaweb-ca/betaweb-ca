// The "Get started" form, shared by the browser and api/lead.ts. Keep it free of browser code.
import { isPlanId, type PlanId } from './plans.js'

export type Lead = {
  name: string
  phone: string
  email: string
  businessName: string
  businessType: string
  goal: string
  plan: PlanId | 'unsure'
}

export type LeadErrors = Partial<Record<keyof Lead, string>>

const LIMITS: Record<Exclude<keyof Lead, 'plan'>, number> = {
  name: 100,
  phone: 40,
  email: 200,
  businessName: 150,
  businessType: 150,
  goal: 2000,
}

/** Trims and checks the form. Returns the cleaned lead with a message for each field that needs fixing. */
export function checkLead(input: Record<string, unknown>): { lead: Lead; errors: LeadErrors } {
  const text = (key: keyof typeof LIMITS) => String(input[key] ?? '').trim().slice(0, LIMITS[key])
  const lead: Lead = {
    name: text('name'),
    phone: text('phone'),
    email: text('email'),
    businessName: text('businessName'),
    businessType: text('businessType'),
    goal: text('goal'),
    plan: isPlanId(input.plan) ? input.plan : 'unsure',
  }
  const errors: LeadErrors = {}
  const digits = lead.phone.replace(/\D/g, '').length
  if (!lead.name) errors.name = 'Enter your name.'
  if (digits < 10 || digits > 15) errors.phone = 'Enter a phone number with its area code.'
  if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) errors.email = 'Check this email address.'
  if (!lead.businessType) errors.businessType = 'Tell us what kind of business it is.'
  if (!lead.goal) errors.goal = 'Tell us what you need the website for.'
  return { lead, errors }
}

export function leadSummary(lead: Lead): string {
  return [
    `Name: ${lead.name}`,
    `Phone: ${lead.phone}`,
    lead.email && `Email: ${lead.email}`,
    lead.businessName && `Business name: ${lead.businessName}`,
    `Type of business: ${lead.businessType}`,
    `Plan: ${lead.plan === 'unsure' ? 'Not sure yet' : lead.plan === 'basic' ? 'Basic' : 'Premium'}`,
    `What they need: ${lead.goal}`,
  ]
    .filter(Boolean)
    .join('\n')
}
