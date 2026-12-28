import { describe, it, expect, vi, afterEach } from "vitest"

afterEach(() => {
  vi.unstubAllEnvs()
  vi.resetModules()
})

describe("analytics config", () => {
  it("falls back to the site's public GA4 and PostHog IDs when env vars are missing", async () => {
    vi.stubEnv("NEXT_PUBLIC_GA_ID", "")
    vi.stubEnv("NEXT_PUBLIC_POSTHOG_KEY", "")
    const cfg = await import("@/lib/analyticsConfig")
    expect(cfg.GA_ID).toBe("G-MP2PBP55BL")
    expect(cfg.POSTHOG_KEY).toMatch(/^phc_/)
  })

  it("lets env vars override the defaults", async () => {
    vi.stubEnv("NEXT_PUBLIC_GA_ID", "G-OTHER")
    vi.stubEnv("NEXT_PUBLIC_POSTHOG_KEY", "phc_other")
    const cfg = await import("@/lib/analyticsConfig")
    expect(cfg.GA_ID).toBe("G-OTHER")
    expect(cfg.POSTHOG_KEY).toBe("phc_other")
  })
})
