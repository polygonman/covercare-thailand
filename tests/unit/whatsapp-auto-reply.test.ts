// @vitest-environment node
import { createHmac } from "node:crypto"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { POST } from "@/app/api/whatsapp/bird/route"
import { visitorMessage } from "@/lib/planReply"

const KEY = Buffer.from("test-signing-key")
const SECRET = `whsec_${KEY.toString("base64")}`
const VISITOR = { phone_number: "+15550001111", bsuid: "US.1" }
const planText = visitorMessage({ planId: "mdc8", age: 35, gender: "m" })
const ago = (ms: number) => new Date(Date.now() - ms).toISOString()
const MIN = 60_000

type Msg = { id: string; direction: string; created_at: string; reference?: string }

function event(over: { text?: string; to?: string; type?: string; timestamp?: string; data?: object } = {}) {
  return {
    type: over.type ?? "whatsapp.received",
    timestamp: over.timestamp ?? ago(1000),
    data: {
      whatsapp_id: "wam_new",
      direction: "inbound",
      from: VISITOR,
      to: { phone_number: over.to ?? "+66611965363" },
      text: { body: over.text ?? planText },
      ...over.data,
    },
  }
}

function signed(body: object, secretKey = KEY) {
  const raw = JSON.stringify(body)
  const ts = String(Math.floor(Date.now() / 1000))
  const sig = createHmac("sha256", secretKey).update(`msg_1.${ts}.${raw}`).digest("base64")
  return new Request("http://localhost/api/whatsapp/bird", {
    method: "POST",
    body: raw,
    headers: { "webhook-id": "msg_1", "webhook-timestamp": ts, "webhook-signature": `v1,${sig}` },
  })
}

let sent: { key: string; body: { to: string; from: string; text: { body: string }; reference: string } }[]
function bird(history: Msg[] = [], sendStatus: number[] = []) {
  sent = []
  const mock = vi.fn(async (_url: string, init?: RequestInit) => {
    if (init?.method !== "POST") return Response.json({ data: history })
    const status = sendStatus.shift() ?? 202
    if (status >= 400) return new Response("{}", { status })
    sent.push({ key: new Headers(init.headers).get("Idempotency-Key")!, body: JSON.parse(String(init.body)) })
    return Response.json({ id: "wam_out" }, { status })
  })
  vi.stubGlobal("fetch", mock)
  return mock
}
const run = async (e = event()) => (await (await POST(signed(e))).json()).result

describe("POST /api/whatsapp/bird", () => {
  beforeEach(() => {
    vi.stubEnv("BIRD_WEBHOOK_SECRET", SECRET)
    vi.stubEnv("BIRD_API_KEY", "bk_us1_test")
    vi.stubEnv("WHATSAPP_AUTOREPLY_MODE", "live")
    vi.spyOn(console, "error").mockImplementation(() => {})
    bird()
  })
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.unstubAllEnvs()
    vi.restoreAllMocks()
  })

  it("answers a new chat from a plan button with the price, then the questions", async () => {
    expect(await run()).toBe("replied")
    expect(sent.map((s) => s.body.to)).toEqual([VISITOR.phone_number, VISITOR.phone_number])
    expect(sent[0].body.text.body).toContain("My Double Care 8M")
    expect(sent[1].body.text.body).toContain("Date of birth")
    expect(new Set(sent.map((s) => s.key)).size).toBe(2)
  })

  it("sends nothing unless it was switched on", async () => {
    for (const mode of ["", "off", "LIVE", "yes"]) {
      vi.stubEnv("WHATSAPP_AUTOREPLY_MODE", mode)
      expect(await run()).toBe("off")
    }
    expect(sent).toHaveLength(0)
  })

  it("in test mode answers only the listed numbers", async () => {
    vi.stubEnv("WHATSAPP_AUTOREPLY_MODE", "test")
    expect(await run()).toBe("not a test number")
    vi.stubEnv("WHATSAPP_AUTOREPLY_TEST_NUMBERS", "+66 1, +1 555 000 1111")
    expect(await run()).toBe("replied")
  })

  it("in test mode the same phone can try again", async () => {
    vi.stubEnv("WHATSAPP_AUTOREPLY_MODE", "test")
    vi.stubEnv("WHATSAPP_AUTOREPLY_TEST_NUMBERS", VISITOR.phone_number)
    bird([{ id: "a", direction: "outbound", created_at: ago(MIN) }])
    expect(await run()).toBe("replied")
  })

  it("uses the same keys for two quick presses by one person", async () => {
    await run()
    const first = sent.map((s) => s.key)
    bird()
    await run(event({ data: { whatsapp_id: "wam_second" } }))
    expect(sent.map((s) => s.key)).toEqual(first)
  })

  it("rejects a wrong or missing signature", async () => {
    expect((await POST(signed(event(), Buffer.from("other")))).status).toBe(400)
    const bare = new Request("http://localhost/x", { method: "POST", body: JSON.stringify(event()) })
    expect((await POST(bare)).status).toBe(400)
    expect(sent).toHaveLength(0)
  })

  it.each([
    ["an ordinary message", event({ text: "Hey" })],
    ["another of our numbers", event({ to: "+15559999999" })],
    ["another event type", event({ type: "whatsapp.delivered" })],
    ["a group", event({ data: { group_id: "wag_1" } })],
    ["a late retry", event({ timestamp: ago(11 * MIN) })],
  ])("stays silent for %s", async (_name, e) => {
    expect(await run(e)).not.toBe("replied")
    expect(sent).toHaveLength(0)
  })

  it.each([
    ["Tonkla already wrote", [{ id: "a", direction: "outbound", created_at: ago(MIN) }]],
    ["the person wrote before", [{ id: "a", direction: "inbound", created_at: ago(24 * 60 * MIN) }]],
  ])("stays silent when %s", async (_name, history) => {
    bird(history)
    expect(await run()).toBe("existing chat")
    expect(sent).toHaveLength(0)
  })

  it("still answers when the person typed Hi a moment earlier", async () => {
    bird([{ id: "wam_new", direction: "inbound", created_at: ago(1000) }, { id: "a", direction: "inbound", created_at: ago(MIN) }])
    expect(await run()).toBe("replied")
  })

  it("asks for a retry when Bird is down, then reuses the same keys", async () => {
    bird([], [202, 503])
    expect((await POST(signed(event()))).status).toBe(502)
    const first = sent[0].key
    bird([{ id: "wam_out", direction: "outbound", created_at: ago(500), reference: "plan-auto-reply:wam_new" }])
    expect(await run()).toBe("replied")
    expect(sent[0].key).toBe(first)
  })

  it("does not retry when Bird refuses, such as an empty wallet", async () => {
    bird([], [402])
    expect(await run()).toBe("refused")
  })
})
