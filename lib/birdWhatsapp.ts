// The small part of Bird's WhatsApp API that the plan auto-reply needs.
// Docs: bird.com/docs/guides/webhooks (signatures) and /docs/api/reference (messages).
import { createHmac, timingSafeEqual } from "node:crypto"

const TOLERANCE_SECONDS = 300

/** Standard Webhooks check over the raw body. */
export function verifyBirdSignature(rawBody: string, headers: Headers, secret: string, now = Date.now()): boolean {
  const id = headers.get("webhook-id")
  const timestamp = headers.get("webhook-timestamp")
  const signature = headers.get("webhook-signature")
  if (!id || !timestamp || !signature || !secret.startsWith("whsec_")) return false
  if (!(Math.abs(now / 1000 - Number(timestamp)) <= TOLERANCE_SECONDS)) return false
  const key = Buffer.from(secret.slice("whsec_".length), "base64")
  const expected = createHmac("sha256", key).update(`${id}.${timestamp}.${rawBody}`).digest()
  return signature.split(" ").some((part) => {
    const sent = Buffer.from(part.replace(/^v1,/, ""), "base64")
    return sent.length === expected.length && timingSafeEqual(sent, expected)
  })
}

export interface BirdMessage {
  id: string
  direction: "inbound" | "outbound"
  created_at: string
  reference?: string | null
}

export class BirdError extends Error {
  constructor(public status: number, message: string) {
    super(message)
  }
}

export function birdClient(apiKey: string) {
  const region = apiKey.match(/^b[km]_(us1|eu1)_/)?.[1] ?? "us1"
  const base = `https://${region}.platform.bird.com/v1/whatsapp/messages`

  async function call(url: string, init: RequestInit = {}) {
    const res = await fetch(url, {
      ...init,
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json", ...init.headers },
      signal: AbortSignal.timeout(4000),
    })
    // Only the status goes in the error: the body can repeat the customer's number.
    if (!res.ok) throw new BirdError(res.status, `Bird answered ${res.status}`)
    return res.json()
  }

  return {
    /** Both sides of the chat with one person, newest first (Bird keeps 30 days). */
    async history(contact: { bsuid?: string; phone_number?: string }): Promise<BirdMessage[]> {
      const query = contact.bsuid
        ? `bsuid=${encodeURIComponent(contact.bsuid)}`
        : `phone_number=${encodeURIComponent(contact.phone_number ?? "")}`
      const page = await call(`${base}?limit=20&${query}`)
      return page.data
    },
    async sendText(m: { to: string; from: string; body: string; reference: string; key: string }) {
      await call(base, {
        method: "POST",
        headers: { "Idempotency-Key": m.key },
        body: JSON.stringify({
          to: m.to,
          from: m.from,
          text: { body: m.body },
          reference: m.reference,
          tags: [{ name: "flow", value: "plan-auto-reply" }],
        }),
      })
    },
  }
}
