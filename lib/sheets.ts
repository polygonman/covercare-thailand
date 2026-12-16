import type { Lead } from "@/types/lead"
import { SEGMENT_LABELS } from "@/types/lead"

/**
 * Sends a lead to the Google Sheet "ติดตามลูกค้า | ดอท" (tab "ลีดจากเว็บ")
 * through an Apps Script web app that lives inside that sheet.
 * The free-text message is left out on purpose: the sheet does not hold
 * health details. It still reaches the inbox through Formspree.
 *
 * Returns true only when the script confirms that it wrote the row.
 */
export async function appendLeadToSheet(lead: Lead): Promise<boolean> {
  const url = process.env.SHEETS_WEBHOOK_URL
  const secret = process.env.SHEETS_WEBHOOK_SECRET
  if (!url || !secret) {
    console.log("[sheets] Skipped — SHEETS_WEBHOOK_URL or SHEETS_WEBHOOK_SECRET not set at runtime")
    return false
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      // Apps Script answers with a redirect to the result; fetch follows it.
      redirect: "follow",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        secret,
        name: lead.name,
        email: lead.email,
        whatsapp: lead.whatsapp,
        situation: SEGMENT_LABELS[lead.segment],
        needs: lead.needs.join(", "),
        score: lead.score,
      }),
    })
    const text = await res.text()
    let ok = false
    try {
      ok = res.ok && JSON.parse(text)?.ok === true
    } catch {
      ok = false
    }
    if (!ok) {
      console.error("[sheets] Failed:", res.status, text.slice(0, 200))
    }
    return ok
  } catch (err) {
    console.error("[sheets] Error:", err)
    return false
  }
}
