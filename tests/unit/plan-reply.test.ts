import { describe, it, expect } from "vitest"
import { annualPremium, mainContract } from "@/lib/quickRates"
import { PLAN_CONTENT } from "@/lib/planContent"
import { REPLY_PLANS, autoReplies, parsePick, planEstimate, priceMessage, visitorMessage, whatsappHref } from "@/lib/planReply"

describe("plan reply text", () => {
  it("covers every plan page", () => {
    for (const p of PLAN_CONTENT) expect(REPLY_PLANS[p.engineId]?.slug).toBe(p.slug)
  })

  it("reads back every plan, age and sex the button can produce", () => {
    for (const planId of Object.keys(REPLY_PLANS))
      for (let age = 11; age <= 70; age++)
        for (const gender of ["m", "f"] as const) {
          const pick = { planId, age, gender }
          expect(parsePick(visitorMessage(pick))).toEqual(pick)
          expect(autoReplies(pick)).toHaveLength(2)
        }
  })

  it("uses the same sum as the plan pages", () => {
    const pick = { planId: "mdc8", age: 35, gender: "m" as const }
    const total = annualPremium("mdc8", 35, "m")! + mainContract(35, "m")!.premium
    expect(planEstimate(pick)).toBe(total)
    expect(priceMessage(pick)).toContain(`${total.toLocaleString("en-US")} THB a year`)
    expect(decodeURIComponent(whatsappHref(pick))).toContain("Ref: DC8-35M")
  })

  it("ignores a price the visitor typed", () => {
    const text = visitorMessage({ planId: "fc80", age: 40, gender: "f" }).replace(/[\d,]+ THB/, "1 THB")
    expect(priceMessage(parsePick(text)!)).not.toContain("*1 THB")
  })

  it.each(["Hi! I found your website", "Ref: DC8", "Ref: DC8-05M", "Ref: DC8-99M", "Ref: XX9-35M", "my Ref: DC8-35M please", ""])(
    "does not treat %j as a plan message", (text) => expect(parsePick(text)).toBeNull())

  it("labels the price as an estimate and says the reply is automatic", () => {
    for (const planId of Object.keys(REPLY_PLANS)) {
      const text = priceMessage({ planId, age: 50, gender: "f" })!
      expect(text).toContain("automatic reply")
      expect(text).toContain("estimate, not an official quote")
    }
  })
})
