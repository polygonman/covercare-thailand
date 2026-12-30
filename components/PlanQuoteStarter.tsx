"use client"

import { useState } from "react"
import { MessageCircle } from "lucide-react"
import WhatsAppLink from "./WhatsAppLink"
import { thb, type Gender } from "@/lib/quickRates"
import { MAX_AGE, MIN_AGE, planEstimate, whatsappHref, type PlanPick } from "@/lib/planReply"

const AGES = Array.from({ length: MAX_AGE - MIN_AGE + 1 }, (_, i) => MIN_AGE + i)

/**
 * Age + sex, the price straight away, and a WhatsApp button that carries all of it.
 * Drop it on a plan page with that plan's engineId. `onChange` is for the sample page.
 */
export default function PlanQuoteStarter({
  planId,
  source,
  onChange,
}: {
  planId: string
  source: string
  onChange?: (pick: PlanPick) => void
}) {
  const [age, setAge] = useState(35)
  const [gender, setGender] = useState<Gender>("m")
  const pick: PlanPick = { planId, age, gender }
  const total = planEstimate(pick)

  function update(next: Partial<PlanPick>) {
    const p = { ...pick, ...next }
    setAge(p.age)
    setGender(p.gender)
    onChange?.(p)
  }

  return (
    <div className="rounded-3xl p-5 sm:p-6 bg-white flex flex-col gap-4" style={{ border: "1px solid var(--ink-200)" }}>
      <div className="flex flex-wrap gap-4">
        <label className="flex flex-col gap-1.5 text-sm font-semibold text-navy-800">
          Age
          <select
            value={age}
            onChange={(e) => update({ age: Number(e.target.value) })}
            className="h-11 rounded-xl px-3 text-base font-medium bg-white"
            style={{ border: "1px solid var(--ink-300)" }}
          >
            {AGES.map((a) => <option key={a} value={a}>{a}</option>)}
          </select>
        </label>
        <fieldset className="flex flex-col gap-1.5">
          <legend className="text-sm font-semibold text-navy-800 mb-1.5">Sex</legend>
          <div className="flex gap-2">
            {(["m", "f"] as const).map((g) => (
              <button
                key={g}
                type="button"
                aria-pressed={gender === g}
                onClick={() => update({ gender: g })}
                className="h-11 px-5 rounded-xl text-base font-medium cursor-pointer"
                style={gender === g
                  ? { background: "var(--navy-700)", color: "#fff", border: "1px solid var(--navy-700)" }
                  : { background: "#fff", color: "var(--navy-800)", border: "1px solid var(--ink-300)" }}
              >
                {g === "m" ? "Male" : "Female"}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <p aria-live="polite" className="text-navy-900">
        <span className="text-3xl font-black" style={{ letterSpacing: "-0.02em" }}>{total == null ? "–" : thb(total)}</span>
        <span className="text-sm text-ink-600"> a year, estimate</span>
      </p>

      <WhatsAppLink
        source={source}
        href={whatsappHref(pick)}
        className="flex items-center justify-center gap-2 min-h-12 px-6 py-3 rounded-full text-base font-semibold text-white"
        style={{ background: "#15803D" }}
      >
        <MessageCircle size={18} strokeWidth={2.5} aria-hidden /> Send this to us on WhatsApp
      </WhatsAppLink>

      <p className="text-xs text-ink-600" style={{ lineHeight: 1.5 }}>
        Includes the required Whole Life A99/20 policy, for a healthy applicant in a standard job. The final premium is set after Allianz Ayudhya reviews your application.
      </p>
    </div>
  )
}
