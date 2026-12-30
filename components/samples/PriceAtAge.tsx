"use client"

import { useState } from "react"
import { annualPremium, mainContract, thb, type Gender } from "@/lib/quickRates"

// Sample only: one live price for the age and gender the visitor picks.
export default function PriceAtAge({ engineId, dark = false }: { engineId: string; dark?: boolean }) {
  const [age, setAge] = useState(35)
  const [g, setG] = useState<Gender>("m")
  const ipd = annualPremium(engineId, age, g) ?? 0
  const total = ipd + (mainContract(age, g)?.premium ?? 0)
  const fg = dark ? "#fff" : "var(--navy-950)"
  const sub = dark ? "var(--navy-200)" : "var(--ink-600)"
  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <label className="text-sm font-semibold" style={{ color: sub }} htmlFor="sample-age">Your age</label>
        <select id="sample-age" value={age} onChange={(e) => setAge(Number(e.target.value))} className="rounded-full px-4 py-2 text-sm font-semibold" style={{ background: dark ? "rgba(255,255,255,0.1)" : "#fff", color: fg, border: dark ? "1px solid rgba(255,255,255,0.25)" : "1px solid var(--ink-200)" }}>
          {Array.from({ length: 60 }, (_, i) => i + 11).map((a) => <option key={a} value={a} style={{ color: "#000" }}>{a}</option>)}
        </select>
        <div className="flex rounded-full p-1" style={{ background: dark ? "rgba(255,255,255,0.1)" : "var(--ink-100)" }}>
          {(["m", "f"] as Gender[]).map((x) => (
            <button key={x} type="button" onClick={() => setG(x)} className="px-4 py-1.5 rounded-full text-sm font-semibold" style={{ background: g === x ? (dark ? "#fff" : "var(--navy-800)") : "transparent", color: g === x ? (dark ? "var(--navy-900)" : "#fff") : sub }}>
              {x === "m" ? "Male" : "Female"}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-4 font-black" style={{ color: fg, fontSize: "clamp(2.2rem, 6vw, 3.2rem)", letterSpacing: "-0.03em", lineHeight: 1 }}>
        {thb(total)}<span className="text-base font-semibold" style={{ color: sub }}> a year, all-in</span>
      </p>
      <p className="text-xs mt-2" style={{ color: sub }}>This plan plus the minimum required Whole Life A99/20 main contract, for a healthy applicant in a standard job. Final premium is set after the company reviews your health.</p>
    </div>
  )
}
