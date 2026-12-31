// The cheaper version of a plan: the customer pays the first part of each year's bills.
import { thb } from "@/lib/quickRates"
import type { PlanVisual } from "@/lib/planVisuals"
import { CARD } from "./bits"

export default function Deductible({ d }: { d: NonNullable<PlanVisual["deductible"]> }) {
  const less = Math.round((1 - d.with / d.without) * 100)
  const rows = [
    { label: "No deductible", price: d.without, color: "var(--sky-300)" },
    { label: `${thb(d.amount)} deductible`, price: d.with, color: "var(--navy-700)" },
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
              <span className="block h-3 mt-1.5 rounded-[4px]" aria-hidden style={{ width: `${(r.price / d.without) * 100}%`, background: r.color }} />
            </li>
          ))}
        </ul>
        <p className="text-sm mt-3" style={{ color: "var(--ink-600)" }}>
          About {less}% less. Allianz Ayudhya&apos;s example for a man of 35: the health plan only, before the life policy that comes with it.
        </p>
      </div>
    </div>
  )
}
