import { describe, it, expect } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import { LADDER, PLAN_VISUALS, TEN_ILLNESSES, setVisitPremium, splitStay } from "@/lib/planVisuals"
import { PLAN_CONTENT } from "@/lib/planContent"
import { COMPARE, PLAN_FIT, PLAN_STATS } from "@/lib/planFacts"
import { PLANS, annualPremium, opdPremium } from "@/lib/quickRates"
import { planEstimate } from "@/lib/planReply"
import StayExample from "@/components/visual/StayExample"

const v = PLAN_VISUALS["my-double-care-15m"]

describe("plan pictures", () => {
  it("splits the example bill by the plan's daily limits", () => {
    expect(splitStay(5000, v)).toMatchObject({ bill: 340000, you: 0, plan: 340000 })
    expect(splitStay(8000, v)).toMatchObject({ bill: 355000, you: 10000, plan: 345000 })
    expect(splitStay(12000, v)).toMatchObject({ bill: 375000, you: 30000, plan: 345000 })
  })

  it("says the same as the comparison table and the rate engine", () => {
    const row = (label: string) => COMPARE.rows.find((r) => r.label === label)!.v
    LADDER.forEach((p) => {
      const i = COMPARE.cols.findIndex((c) => c.slug === p.slug)
      expect(row("Yearly limit")[i]).toBe(`฿${p.limit}M`)
      expect(row("Room & board")[i]).toBe(`${p.room} a day`)
      expect(String(row("Out-patient (OPD)")[i]).startsWith(p.clinic)).toBe(true)
      expect(PLANS.find((x) => x.id === p.engineId)!.coverage).toBe(p.limit * 1_000_000)
      if (p.doubled) expect(row("After 1 of 10 covered critical illnesses")[i]).toBe(`Doubles to ฿${p.doubled}M`)
    })
    expect(TEN_ILLNESSES).toHaveLength(10)
  })

  it("uses each plan's own limits in the pictures", () => {
    LADDER.forEach((p) => {
      const x = PLAN_VISUALS[p.slug]
      expect(x.limit).toEqual({ base: p.limit, ...(p.doubled ? { doubled: p.doubled } : {}) })
      expect(`฿${x.roomPerDay.toLocaleString("en-US")}`).toBe(p.room)
      expect(x.capped[0].value).toBe(p.room)
    })
    // 8M: the room and the doctor are both over the daily limit. First Class Ultra has no doctor limit.
    expect(splitStay(8000, PLAN_VISUALS["my-double-care-8m"])).toMatchObject({ bill: 355000, you: 30000 })
    expect(splitStay(12000, PLAN_VISUALS["first-class-ultra-80m"])).toMatchObject({ bill: 375000, you: 10000 })
    expect(splitStay(12000, PLAN_VISUALS["first-class-ultra-100m"])).toMatchObject({ bill: 375000, you: 0 })
  })

  it("matches the prices printed in the brochures", () => {
    // Double Care page 5, man of 35, health plan only. First Class Ultra page 6, with the life policy.
    expect(annualPremium("mdc8", 35, "m")).toBe(PLAN_VISUALS["my-double-care-8m"].deductible!.without)
    const fc80 = PLANS.find((x) => x.id === "fc80")!
    expect(planEstimate({ planId: "fc80", age: 35, gender: "m" })).toBe(48159)
    expect(48159 + opdPremium(fc80, 35, "m")!).toBe(75506)
    expect(planEstimate({ planId: "fc100", age: 35, gender: "m" })).toBe(108093)
    expect(planEstimate({ planId: "fc100", age: 50, gender: "f" })).toBe(195922)
  })

  it("prices the set-amount clinic add-on as the brochure does, and stops at 60", () => {
    // First Class Ultra brochure page 6, OPDMFCPD plan 3000, with the life policy.
    const all = (age: number, gender: "m" | "f") => planEstimate({ planId: "fc80", age, gender })! + setVisitPremium(age, gender)!
    expect(all(35, "m")).toBe(58909)
    expect(all(35, "f")).toBe(72771)
    expect(all(45, "m")).toBe(64943)
    expect(all(45, "f")).toBe(80478)
    expect(all(60, "m")).toBe(101567)
    expect(all(60, "f")).toBe(103323)
    expect(setVisitPremium(61, "m")).toBeNull()
  })

  it("labels the bill as an example and updates it with the room price", () => {
    render(<StayExample roomPerDay={v.roomPerDay} doctorPerDay={v.doctorPerDay} roomChoices={v.roomChoices} />)
    expect(screen.getByText(/Example only/)).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "฿12,000" }))
    expect(screen.getByText("฿30,000")).toBeInTheDocument()
  })
})

describe("First Class Ultra 80M summaries", () => {
  it("name the actual-cost (as-charged) add-on wherever they promise check-ups or vaccines", () => {
    const p = PLAN_CONTENT.find((x) => x.slug === "first-class-ultra-80m")!
    const v = PLAN_VISUALS["first-class-ultra-80m"]
    const lines = [
      p.positioning,
      ...p.bestFor.split(". "),
      ...p.benefits,
      ...p.planBetter,
      ...PLAN_STATS[p.slug].map((s) => s.small),
      ...PLAN_FIT[p.slug].yes,
      ...v.not.map((i) => `${i.label} ${i.note ?? ""}`),
      ...v.startsAfter.map((s) => s.what),
    ].filter((t) => /check-?up|vaccin|rehab/i.test(t))
    expect(lines.length).toBeGreaterThan(5)
    for (const t of lines) expect(t).toMatch(/as-charged|actual cost/)
  })
})
