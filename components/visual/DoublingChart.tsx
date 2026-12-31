// How the yearly limit doubles after a first covered critical illness, year by year.
import type { PlanVisual } from "@/lib/planVisuals"
import { TEN_ILLNESSES } from "@/lib/planVisuals"
import { CARD, Fold } from "./bits"

const YEARS = [1, 2, 3, 4, 5, 6]
const UNIT = 84 // height of the normal limit, px

export default function DoublingChart({ limit }: { limit: Required<PlanVisual["limit"]> }) {
  const { base, doubled } = limit
  return (
    <div className="grid md:grid-cols-[1.4fr_1fr] gap-4 items-stretch">
      <figure className="rounded-3xl p-4 sm:p-6 m-0" style={CARD}>
        <div
          role="img"
          aria-label={`Example: a covered critical illness is found in policy year 1. The yearly limit goes from ${base} to ${doubled} million baht for the rest of year 1 and all of years 2 to 5. In year 6 it goes back to ${base} million.`}
        >
          <div className="flex gap-1.5 sm:gap-3 items-end">
            <div className="text-center pb-1.5" style={{ flex: 5, borderBottom: "2px solid var(--sky-500)" }}>
              <span className="text-2xl sm:text-3xl font-black" style={{ color: "var(--navy-900)", letterSpacing: "-0.03em" }}>฿{doubled}M</span>
              <span className="text-sm" style={{ color: "var(--ink-600)" }}> a year</span>
            </div>
            <div className="flex-1" />
          </div>
          <div className="flex gap-1.5 sm:gap-3 items-end mt-2">
            {YEARS.map((y) => (
              <div key={y} className="flex-1 min-w-0 flex flex-col gap-0.5">
                {y === 6 ? (
                  <span className="text-center text-xs pb-1" style={{ color: "var(--ink-600)" }}>back to</span>
                ) : (
                  <span className="flex items-center justify-center text-[13px] sm:text-sm font-bold" style={{ height: UNIT, borderRadius: "4px 4px 0 0", background: "var(--sky-300)", color: "var(--navy-950)" }}>+{doubled - base}M</span>
                )}
                <span className="flex items-center justify-center text-[13px] sm:text-sm font-bold" style={{ height: UNIT, background: "var(--navy-700)", color: "#fff", borderRadius: y === 6 ? "4px 4px 0 0" : 0 }}>{base}M</span>
              </div>
            ))}
          </div>
          <div className="flex gap-1.5 sm:gap-3 mt-1.5">
            {YEARS.map((y) => <span key={y} className="flex-1 text-center text-xs" style={{ color: "var(--ink-600)" }}>Year {y}</span>)}
          </div>
          <div className="flex mt-2">
            <span className="rounded-lg px-2.5 py-1 text-xs font-semibold" style={{ background: "var(--coral-100)", color: "#8A2A10" }}>▲ Illness found in year 1</span>
          </div>
        </div>
        <figcaption className="sr-only">Example of the doubled limit over six policy years</figcaption>
      </figure>
      <div className="flex flex-col gap-3 md:gap-5 md:rounded-3xl md:p-6 md:bg-white md:border md:border-[var(--ink-200)]">
        <ul className="text-base lg:text-lg space-y-3 md:flex-1 md:flex md:flex-col md:justify-center md:gap-2" style={{ color: "var(--ink-700)" }}>
          <li><strong style={{ color: "var(--navy-950)" }}>From the day it&apos;s found,</strong> and for the next 4 policy years.</li>
          <li><strong style={{ color: "var(--navy-950)" }}>Once for each illness</strong> on the list.</li>
          <li><strong style={{ color: "var(--navy-950)" }}>Daily limits stay the same,</strong> such as the room.</li>
        </ul>
        <Fold label="See the 10 illnesses">
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-x-4 gap-y-1.5 list-disc pl-5">{TEN_ILLNESSES.map((t) => <li key={t}>{t}</li>)}</ul>
          <p className="mt-3">Each one must meet the definition in the policy.</p>
        </Fold>
      </div>
    </div>
  )
}
