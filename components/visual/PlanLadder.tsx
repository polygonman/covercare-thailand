"use client"
// The four plans as a picture: price at the visitor's age, and how big each yearly limit is.
import Link from "next/link"
import { BedDouble, ChevronRight, Stethoscope } from "lucide-react"
import { LADDER } from "@/lib/planVisuals"
import { planEstimate } from "@/lib/planReply"
import { thb } from "@/lib/quickRates"
import { usePick } from "./pick"

const TOP = Math.max(...LADDER.map((p) => p.limit))

/** Rows on a phone; cards from a tablet up, two by two, or four across where there is room (`across`). */
export default function PlanLadder({ current, across }: { current?: string; across?: boolean }) {
  const { pick } = usePick()
  return (
    <div>
      <ul className={`grid gap-2.5 md:grid-cols-2 ${across ? "md:gap-4 lg:grid-cols-4" : ""}`}>
        {LADDER.map((p) => {
          const here = p.slug === current
          const price = planEstimate({ planId: p.engineId, ...pick })
          const body = (
            <>
              <span className="flex items-start justify-between gap-3 md:flex-col">
                <span className="min-w-0">
                  <span className="block font-bold text-[15px] sm:text-base leading-tight" style={{ color: "var(--navy-950)" }}>{p.name}</span>
                  <span className="block text-[13px] sm:text-sm mt-0.5 leading-snug" style={{ color: "var(--ink-600)" }}>{here ? <>This page<span className="md:hidden">. {p.why}</span></> : p.why}</span>
                </span>
                <span className="text-right shrink-0 flex items-center gap-1 md:text-left md:w-full md:justify-between">
                  <span className="md:flex md:items-baseline md:gap-1.5">
                    <span className="block font-black text-lg sm:text-xl md:text-2xl leading-none" style={{ color: "var(--navy-900)", letterSpacing: "-0.02em" }}>{price == null ? "–" : thb(price)}</span>
                    <span className="block text-xs mt-1 md:mt-0 md:text-sm" style={{ color: "var(--ink-600)" }}>a year</span>
                  </span>
                  {!here && <ChevronRight size={18} aria-hidden style={{ color: "var(--sky-700)" }} />}
                </span>
              </span>
              <span className="flex items-center gap-2 mt-2.5 md:flex-col md:items-stretch md:gap-1.5 md:mt-3.5">
                <span className="flex-1 md:flex-none flex gap-0.5 h-3 rounded-[4px]" aria-hidden style={{ background: "var(--ink-100)" }}>
                  <span style={{ width: `${(p.limit / TOP) * 100}%`, background: "var(--navy-700)", borderRadius: p.doubled ? "4px 0 0 4px" : 4 }} />
                  {p.doubled && <span style={{ width: `${((p.doubled - p.limit) / TOP) * 100}%`, background: "var(--sky-300)", borderRadius: "0 4px 4px 0" }} />}
                </span>
                {/* One width for every plan, so the bars share a scale. */}
                <span className="text-[13px] font-semibold shrink-0 w-24 md:w-auto md:text-sm whitespace-nowrap" style={{ color: "var(--navy-900)" }}>
                  ฿{p.limit}M{p.doubled ? <><span className="sr-only"> doubles to </span><span aria-hidden className="font-normal" style={{ color: "var(--ink-600)" }}> → </span>฿{p.doubled}M</> : null}<span className="hidden md:inline font-normal" style={{ color: "var(--ink-600)" }}> a year</span>
                </span>
              </span>
              <span className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-[13px] md:flex-col md:gap-y-1.5 md:mt-3 md:text-sm" style={{ color: "var(--ink-700)" }}>
                <span className="flex items-center gap-1.5"><BedDouble size={15} aria-hidden style={{ color: "var(--sky-700)" }} /><span className="sr-only md:not-sr-only">Room: </span>{p.room} a day</span>
                <span className="flex items-center gap-1.5"><Stethoscope size={15} aria-hidden style={{ color: "var(--sky-700)" }} />Clinic visits: {p.clinicIn ? <strong>{p.clinic.toLowerCase()}</strong> : p.clinic.toLowerCase()}</span>
              </span>
            </>
          )
          const cls = `block h-full rounded-2xl p-3.5 sm:p-4 no-underline ${across ? "lg:p-5" : ""}`
          return (
            <li key={p.slug}>
              {here
                ? <div className={cls} style={{ background: "var(--sky-50)", border: "2px solid var(--navy-700)" }}>{body}</div>
                : <Link href={`/plans/${p.slug}`} className={`${cls} transition-shadow hover:shadow-md`} style={{ background: "#fff", border: "1px solid var(--ink-200)" }}>{body}</Link>}
            </li>
          )
        })}
      </ul>
      <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs mt-3" style={{ color: "var(--ink-600)" }}>
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm" aria-hidden style={{ background: "var(--navy-700)" }} /> Yearly limit</span>
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm" aria-hidden style={{ background: "var(--sky-300)" }} /> Extra after a serious illness on the list</span>
      </p>
    </div>
  )
}
