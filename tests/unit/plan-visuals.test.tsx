import { describe, it, expect } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import { LADDER, PLAN_VISUALS, TEN_ILLNESSES, splitStay } from "@/lib/planVisuals"
import { COMPARE } from "@/lib/planFacts"
import { PLANS } from "@/lib/quickRates"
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

  it("labels the bill as an example and updates it with the room price", () => {
    render(<StayExample roomPerDay={v.roomPerDay} doctorPerDay={v.doctorPerDay} />)
    expect(screen.getByText(/Example only/)).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "฿12,000" }))
    expect(screen.getByText("฿30,000")).toBeInTheDocument()
  })
})
