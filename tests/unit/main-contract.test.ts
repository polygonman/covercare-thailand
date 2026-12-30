import { describe, it, expect } from "vitest"
import { PLANS, annualPremium, mainContract, opdPremium } from "@/lib/quickRates"
import { REPLY_PLANS, planEstimate } from "@/lib/planReply"

const plan = (id: string) => PLANS.find((p) => p.id === id)!

describe("life policy that goes with a health plan", () => {
  it("matches the two totals quoted on 16 Dec 2026 (age 27, female, with OPD)", () => {
    const main = mainContract(27, "f")!.premium
    expect(main + annualPremium("fc80", 27, "f")! + opdPremium(plan("fc80"), 27, "f")!).toBe(87_108)
    expect(main + annualPremium("mdc8", 27, "f")! + opdPremium(plan("mdc8"), 27, "f", 3000)!).toBe(42_406)
  })

  it("uses 200,000 at every age the plans are sold, and 400,000 for Double Care 30M", () => {
    for (const p of PLANS)
      for (let age = 11; age <= 70; age++)
        for (const g of ["m", "f"] as const) {
          const m = mainContract(age, g, p.id)!
          expect(m.sa).toBe(p.id === "mdc30" ? 400_000 : 200_000)
          expect(m.premium).toBeGreaterThan(0)
        }
  })

  it("gives the WhatsApp reply the same total as the plan pages", () => {
    for (const planId of Object.keys(REPLY_PLANS))
      for (const age of [11, 27, 35, 45, 60, 70])
        expect(planEstimate({ planId, age, gender: "f" })).toBe(annualPremium(planId, age, "f")! + mainContract(age, "f", planId)!.premium)
  })
})
