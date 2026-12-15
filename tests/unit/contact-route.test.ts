// @vitest-environment node
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest"
import { POST } from "@/app/api/contact/route"

const validLead = {
  name: "Test User",
  email: "test@example.com",
  whatsapp: "+66812345678",
  segment: "nomad",
  needs: ["English-speaking agent"],
}

function request(body: unknown) {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  })
}

describe("POST /api/contact", () => {
  beforeEach(() => {
    delete process.env.RESEND_API_KEY
    delete process.env.NOTION_TOKEN
    delete process.env.NOTION_DATABASE_ID
    vi.spyOn(console, "log").mockImplementation(() => {})
    vi.spyOn(console, "error").mockImplementation(() => {})
  })
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it("returns success only when Formspree accepts the lead", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("{}", { status: 200 })))
    const res = await POST(request(validLead))
    expect(res.status).toBe(200)
    const json = await res.json()
    expect(json.success).toBe(true)
    expect(json.delivered).toEqual({ formspree: true, notion: false, email: false })
  })

  it("returns an error when no channel received the lead", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("nope", { status: 500 })))
    const res = await POST(request(validLead))
    expect(res.status).toBe(502)
    const json = await res.json()
    expect(json.success).toBeUndefined()
  })

  it("returns an error when Formspree cannot be reached", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("network down")))
    const res = await POST(request(validLead))
    expect(res.status).toBe(502)
  })

  it("rejects invalid fields", async () => {
    const res = await POST(request({ ...validLead, email: "nope" }))
    expect(res.status).toBe(400)
  })
})
