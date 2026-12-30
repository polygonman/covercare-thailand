import { describe, it, expect } from "vitest"
import { PLANS, annualPremium, mainContract, opdPremium } from "@/lib/quickRates"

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

  it("gives the totals checked against the company tables", () => {
    const total = (id: string, age: number, g: "m" | "f") => annualPremium(id, age, g)! + mainContract(age, g, id)!.premium
    expect(total("mdc30", 35, "m")).toBe(61_069)
    expect(total("mdc30", 50, "f")).toBe(99_995)
    expect(total("mdc8", 35, "m")).toBe(25_558)
  })
})
