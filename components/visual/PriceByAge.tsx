"use client"
// The price at the visitor's age, and how it climbs with age. Tap a bar to read that age.
import { useState } from "react"
import PlanQuoteStarter from "@/components/PlanQuoteStarter"
import { planEstimate } from "@/lib/planReply"
import { thb, type Gender } from "@/lib/quickRates"
import { usePick } from "./pick"

const AGES = [20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70]
const H = 150

export default function PriceByAge({ engineId, source }: { engineId: string; source: string }) {
  const { pick, setPick } = usePick()
  return (
    <div className="grid md:grid-cols-2 gap-4 md:gap-6 items-stretch">
      <PlanQuoteStarter planId={engineId} source={source} onChange={(p) => setPick({ age: p.age, gender: p.gender })} />
      {/* A new age or sex above starts the chart again on that age. */}
      <Chart key={`${pick.age}${pick.gender}`} engineId={engineId} age={pick.age} gender={pick.gender} />
    </div>
  )
}

function Chart({ engineId, age, gender }: { engineId: string; age: number; gender: Gender }) {
  // The bar for the visitor's age band shows their exact age and price.
  const mine = Math.max(0, AGES.findIndex((a) => age <= a))
  const [shown, setShown] = useState(mine)
  const bars = AGES.map((a, i) => {
    const at = i === mine ? age : a
    return { age: at, price: planEstimate({ planId: engineId, age: at, gender }) ?? 0 }
  })
  const max = Math.max(...bars.map((b) => b.price))
  const cur = bars[shown]

  return (
    <div className="rounded-3xl p-5 sm:p-6 bg-white flex flex-col" style={{ border: "1px solid var(--ink-200)" }}>
      <p className="text-sm font-semibold text-navy-800">Your price goes up with age</p>
      <p className="text-sm mt-1" aria-live="polite" style={{ color: "var(--ink-600)" }}>
        Age {cur.age}: <strong className="text-navy-900">{thb(cur.price)}</strong> a year
      </p>
      <div className="flex items-end gap-1 sm:gap-2 mt-auto pt-5" role="group" aria-label={`Estimated price a year by age, ${gender === "m" ? "male" : "female"}`}>
        {bars.map((b, i) => (
          <button
            key={AGES[i]}
            type="button"
            onClick={() => setShown(i)}
            onMouseEnter={() => setShown(i)}
            aria-pressed={i === shown}
            aria-label={`Age ${b.age}: ${thb(b.price)} a year`}
            className="flex-1 min-w-0 flex flex-col items-center justify-end cursor-pointer bg-transparent border-0 p-0"
            style={{ height: H + 24 }}
          >
            <span className="w-full max-w-6" style={{ height: Math.round((b.price / max) * H), borderRadius: "4px 4px 0 0", background: i === shown ? "var(--navy-700)" : "var(--sky-200)" }} />
            <span className="text-xs h-6 pt-1.5" style={{ color: i === shown ? "var(--navy-900)" : "var(--ink-600)", fontWeight: i === shown ? 700 : 400 }}>{b.age}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
