// Care outside a hospital stay that the plan already includes, one number for each.
import type { PlanVisual } from "@/lib/planVisuals"
import { CARD } from "./bits"

export default function EverydayCare({ items }: { items: NonNullable<PlanVisual["everyday"]> }) {
  return (
    <ul className="grid grid-cols-2 md:grid-cols-3 gap-2.5 md:gap-4">
      {items.map((it) => (
        <li key={it.label} className="rounded-3xl p-4 sm:p-5 lg:p-6" style={CARD}>
          <it.icon size={26} strokeWidth={1.75} aria-hidden style={{ color: "var(--navy-700)" }} />
          <span className="block text-sm lg:text-base font-semibold mt-2.5" style={{ color: "var(--navy-900)" }}>{it.label}</span>
          <strong className="block text-xl sm:text-2xl lg:text-3xl font-black" style={{ color: "var(--navy-950)", letterSpacing: "-0.03em" }}>{it.big}</strong>
          <span className="block text-[13px] lg:text-sm leading-snug mt-0.5" style={{ color: "var(--ink-600)" }}>{it.note}</span>
        </li>
      ))}
    </ul>
  )
}
