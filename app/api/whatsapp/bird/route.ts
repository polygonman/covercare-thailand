import { createHash } from "node:crypto"
import { NextResponse } from "next/server"
import { autoReplies, parsePick, WA_NUMBER } from "@/lib/planReply"
import { BirdError, birdClient, verifyBirdSignature } from "@/lib/birdWhatsapp"

// Bird calls this when a WhatsApp message arrives. It answers one kind of message
// only: the first message of a new chat that came from a plan button on this site.
//
// WHATSAPP_AUTOREPLY_MODE
//   off (default)  nobody gets a reply
//   test           only the numbers in WHATSAPP_AUTOREPLY_TEST_NUMBERS get one, every time
//                  they press a button, so the same phone can try it again and again
//   live           every new chat from a plan button gets one
type Mode = "off" | "test" | "live"

// Someone may type "Hi" just before pressing the button. Anything older than this is an existing chat.
const SAME_VISIT_MS = 10 * 60 * 1000

interface ReceivedEvent {
  type: string
  timestamp: string
  data?: {
    whatsapp_id: string
    direction: string
    group_id?: string | null
    from: { phone_number?: string; bsuid?: string }
    to: { phone_number?: string; group_id?: string | null }
    text?: { body?: string }
  }
}

const digits = (s: string | undefined) => (s ?? "").replace(/\D/g, "")
const done = (result: string) => NextResponse.json({ result })

export async function POST(request: Request) {
  const secret = process.env.BIRD_WEBHOOK_SECRET
  const apiKey = process.env.BIRD_API_KEY
  const mode = (process.env.WHATSAPP_AUTOREPLY_MODE ?? "off") as Mode
  if (!secret) return NextResponse.json({ error: "Not configured" }, { status: 503 })

  const raw = await request.text()
  if (!verifyBirdSignature(raw, request.headers, secret)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 })
  }
  if ((mode !== "test" && mode !== "live") || !apiKey) return done("off")

  const event = JSON.parse(raw) as ReceivedEvent
  const msg = event.data
  if (event.type !== "whatsapp.received" || !msg?.text?.body || msg.direction !== "inbound") return done("ignored")
  if (msg.group_id || msg.to.group_id || digits(msg.to.phone_number) !== WA_NUMBER) return done("ignored")

  const pick = parsePick(msg.text.body)
  const replies = pick && autoReplies(pick)
  if (!replies) return done("not a plan message")

  if (mode === "test") {
    const allowed = (process.env.WHATSAPP_AUTOREPLY_TEST_NUMBERS ?? "").split(",").map(digits).filter(Boolean)
    if (!allowed.includes(digits(msg.from.phone_number))) return done("not a test number")
  }

  // Bird retries for a day. A late "automatic" reply could land in the middle of Tonkla's own conversation.
  const receivedAt = Date.parse(event.timestamp)
  if (!(Date.now() - receivedAt < SAME_VISIT_MS)) return done("too late")

  const to = msg.from.phone_number ?? msg.from.bsuid
  if (!to) return done("no sender")

  const bird = birdClient(apiKey)
  const reference = `plan-auto-reply:${msg.whatsapp_id}`
  try {
    const history = await bird.history(msg.from)
    const existingChat = history.some((m) => {
      if (m.id === msg.whatsapp_id) return false
      if (m.direction === "outbound") return m.reference !== reference // ours, from an attempt that stopped halfway
      return receivedAt - Date.parse(m.created_at) > SAME_VISIT_MS
    })
    if (existingChat && mode === "live") return done("existing chat")

    // Keyed by person when live, so two quick presses can't bring two sets of messages.
    const once = mode === "test" ? msg.whatsapp_id : createHash("sha256").update(to).digest("hex").slice(0, 32)
    for (const [i, body] of replies.entries()) {
      await bird.sendText({ to, from: `+${WA_NUMBER}`, body, reference, key: `plan-auto-reply/${once}/${i}` })
    }
    return done("replied")
  } catch (err) {
    const status = err instanceof BirdError ? err.status : 0
    console.error("[plan-auto-reply] Not sent", { status, whatsapp_id: msg.whatsapp_id })
    // A refusal such as an empty wallet won't change on a retry. Tonkla still sees the chat in the app.
    if (status >= 400 && status < 500 && status !== 409 && status !== 429) return done("refused")
    return NextResponse.json({ error: "Try again" }, { status: 502 })
  }
}
