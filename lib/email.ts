import { Resend } from 'resend'
import type { Lead } from '@/types/lead'

const resend = new Resend(process.env.RESEND_API_KEY)

/** Returns true only when Resend accepted the alert email. Resend reports
 *  failures in `error` instead of throwing, so they must be checked. */
export async function sendLeadNotification(lead: Lead): Promise<boolean> {
  const scoreLabel = lead.score >= 70 ? '🔥 HOT' : lead.score >= 40 ? '⚡ WARM' : '❄️ COLD'

  const { error } = await resend.emails.send({
    from: 'CoverCare Thailand <tonkla@thaicovercare.com>',
    to: 'covercareTH@gmail.com',
    subject: `[${scoreLabel}] New Lead: ${lead.name} (${lead.segment})`,
    html: `
      <h2>New Lead — Score: ${lead.score}/100 ${scoreLabel}</h2>
      <table style="border-collapse:collapse;width:100%">
        <tr><td><strong>Name</strong></td><td>${lead.name}</td></tr>
        <tr><td><strong>Email</strong></td><td>${lead.email}</td></tr>
        <tr><td><strong>WhatsApp</strong></td><td>${lead.whatsapp}</td></tr>
        <tr><td><strong>Segment</strong></td><td>${lead.segment}</td></tr>
        <tr><td><strong>Needs</strong></td><td>${lead.needs.join(', ')}</td></tr>
        ${lead.message ? `<tr><td><strong>Message</strong></td><td>${lead.message}</td></tr>` : ''}
        <tr><td><strong>Submitted</strong></td><td>${lead.createdAt}</td></tr>
      </table>
      <p><a href="https://wa.me/${lead.whatsapp.replace(/\D/g, '')}">
        Reply on WhatsApp →
      </a></p>
    `,
  })
  if (error) {
    console.error('[email] Lead alert failed:', error)
    return false
  }
  return true
}

export async function sendLeadConfirmation(lead: Lead): Promise<boolean> {
  const { error } = await resend.emails.send({
    from: 'CoverCare Thailand <tonkla@thaicovercare.com>',
    to: lead.email,
    subject: "Our team will be in touch soon — CoverCare Thailand",
    html: `
      <p>Hi ${lead.name},</p>
      <p>Thank you for reaching out! Our team at CoverCare Thailand — a claims specialist, a hospital nurse, and an Allianz-authorised advisor — has received your details.</p>
      <p>We'll personally follow up within 24 hours to discuss the best Allianz Ayudhya plan for your situation.</p>
      <p>In the meantime, feel free to WhatsApp us directly at <strong>+66 61 196 5363</strong>.</p>
      <br/>
      <p>Best regards,<br/>The CoverCare Thailand team<br/>
      <a href="https://www.thaicovercare.com">www.thaicovercare.com</a></p>
    `,
  })
  if (error) {
    console.error('[email] Customer confirmation failed:', error)
    return false
  }
  return true
}
