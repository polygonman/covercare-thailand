// The cheaper version of a plan: the customer pays the first part of each year's bills.
// Allianz Ayudhya's brochure prices it for a man of 35 only, so the example uses that age,
// with the same life policy added as in the price above it.
import { planEstimate } from "@/lib/planReply"
import { thb } from "@/lib/quickRates"
import type { PlanVisual } from "@/lib/planVisuals"
import { CARD } from "./bits"

export default function Deductible({ engineId, d }: { engineId: string; d: NonNullable<PlanVisual["deductible"]> }) {
  const full = planEstimate({ planId: engineId, age: 35, gender: "m" })
  if (full == null) return null
  const saved = d.without - d.with
  const rows = [
    { label: "No deductible", price: full, color: "var(--sky-300)" },
    { label: `${thb(d.amount)} deductible`, price: full - saved, color: "var(--navy-700)" },
  ]
  return (
    <div className="rounded-3xl p-5 sm:p-6 mt-4 md:mt-6 md:grid md:grid-cols-2 md:gap-10 md:items-center" style={CARD}>
      <div>
        <h3 className="text-lg lg:text-xl font-bold" style={{ color: "var(--navy-950)" }}>Want a lower price?</h3>
        <p className="text-base mt-1.5" style={{ color: "var(--ink-700)" }}>
          Choose the {thb(d.amount)} deductible. You pay the first {thb(d.amount)} of covered bills each policy year, and the plan pays from there.
        </p>
      </div>
      <div className="mt-4 md:mt-0">
        <ul className="space-y-3">
          {rows.map((r) => (
            <li key={r.label}>
              <span className="flex justify-between gap-3 text-sm" style={{ color: "var(--navy-900)" }}><span>{r.label}</span><strong>{thb(r.price)} a year</strong></span>
              <span className="block h-3 mt-1.5 rounded-[4px]" aria-hidden style={{ width: `${(r.price / full) * 100}%`, background: r.color }} />
            </li>
          ))}
        </ul>
        <p className="text-sm mt-3" style={{ color: "var(--ink-600)" }}>
          Estimates for a healthy man of 35, with the life policy included. That&apos;s {thb(saved)} less a year.
        </p>
      </div>
    </div>
  )
}
