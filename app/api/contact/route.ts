import { NextResponse } from "next/server"
import { z } from "zod"
import { scoreLead } from "@/types/lead"
import type { Lead } from "@/types/lead"

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  whatsapp: z.string().min(7),
  segment: z.enum(["corporate", "nomad", "tech", "retiree", "visitor"]),
  needs: z.array(z.string()).min(1),
  message: z.string().optional(),
})

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 })
  }

  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid fields", details: parsed.error.flatten() }, { status: 400 })
  }

  const data = parsed.data
  const lead: Lead = {
    ...data,
    score: scoreLead(data.segment, data.needs),
    createdAt: new Date().toISOString(),
  }

  const results = await deliverLead(lead)

  // A lead only counts as received if at least one channel that a human reads
  // actually accepted it. Before, every failure was swallowed and the visitor
  // always saw "Thank you!" — so a broken Formspree/email setup lost leads silently.
  if (!results.formspree && !results.email && !results.notion) {
    console.error("[contact] Lead NOT delivered to any channel", { results })
    return NextResponse.json({ error: "Delivery failed", delivered: results }, { status: 502 })
  }

  return NextResponse.json({ success: true, score: lead.score, delivered: results })
}

type DeliveryResults = { formspree: boolean; notion: boolean; email: boolean }

async function deliverLead(lead: Lead): Promise<DeliveryResults> {
  const [formspree, notion, email] = await Promise.all([
    sendToFormspree(lead),
    import("@/lib/notion")
      .then(({ createLeadRow }) => createLeadRow(lead))
      .catch((err) => {
        console.error("[notion] Error:", err)
        return false
      }),
    process.env.RESEND_API_KEY
      ? import("@/lib/email")
          .then(({ sendLeadNotification, sendLeadConfirmation }) =>
            Promise.all([sendLeadNotification(lead), sendLeadConfirmation(lead)])
          )
          .then(([notified]) => notified)
          .catch((err) => {
            console.error("[email] Error:", err)
            return false
          })
      : skipped("[email] Skipped — RESEND_API_KEY not set at runtime"),
  ])
  console.log("[contact] Lead delivery", { formspree, notion, email })
  return { formspree, notion, email }
}

// Formspree — always on, delivers to covercareTH@gmail.com
async function sendToFormspree(lead: Lead): Promise<boolean> {
  try {
    const form = new FormData()
    Object.entries({ ...lead, needs: lead.needs.join(", ") }).forEach(([k, v]) =>
      form.append(k, String(v))
    )
    const res = await fetch("https://formspree.io/f/xzdodkda", {
      method: "POST",
      body: form,
      headers: { Accept: "application/json" },
    })
    if (!res.ok) {
      console.error("[formspree] Failed:", res.status, await res.text().catch(() => ""))
      return false
    }
    return true
  } catch (err) {
    console.error("[formspree] Error:", err)
    return false
  }
}

async function skipped(reason: string): Promise<boolean> {
  console.log(reason)
  return false
}
