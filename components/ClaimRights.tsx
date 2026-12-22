import { Award } from "lucide-react"
import type { ClaimMode, Hospital } from "@/lib/hospitals-data"

type Tone = "green" | "amber" | "red" | "slate" | "sky"

const TONES: Record<Tone, string> = {
  green: "bg-emerald-50 text-emerald-700 border-emerald-100",
  amber: "bg-amber-50 text-amber-800 border-amber-100",
  red: "bg-rose-50 text-rose-700 border-rose-100",
  slate: "bg-slate-50 text-slate-600 border-slate-200",
  sky: "bg-sky-50 text-navy-700 border-sky-100",
}

function Pill({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-xs ${TONES[tone]}`}>
      {children}
    </span>
  )
}

function modeChip(label: string, mode: ClaimMode, conditional: boolean) {
  if (mode === "suspended") return <Pill tone="red">{label}: direct billing suspended</Pill>
  if (mode === "payFirst") return <Pill tone="amber">{label}: pay first, claim back</Pill>
  if (conditional) return <Pill tone="amber">{label}: direct billing with conditions</Pill>
  return <Pill tone="green">{label}: direct billing</Pill>
}

/**
 * What an Allianz Ayudhya individual health policy can use at this hospital,
 * from the company's life-insurance hospital search and its hospital list.
 */
export default function ClaimRights({ h, compact = false }: { h: Hospital; compact?: boolean }) {
  const ind = h.claims.individual
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {ind && (ind.ipd || ind.opd) ? (
        <>
          {ind.ipd && modeChip("Inpatient", ind.ipd, h.ipdConditional)}
          {ind.opd && modeChip("Outpatient", ind.opd, false)}
          {!ind.ipd && <Pill tone="slate">Outpatient only</Pill>}
        </>
      ) : (
        <Pill tone="slate">
          {h.claims.group || h.claims.accident
            ? "Group or accident cover only, not individual policies"
            : "Check with us before a visit"}
        </Pill>
      )}
      {h.checkFirst && <Pill tone="slate">Check with us before a visit</Pill>}
      {!compact && ind?.checkup && <Pill tone="sky">Pre-insurance health check</Pill>}
      {!compact && h.allianzAward && (
        <Pill tone="sky">
          <Award className="w-3 h-3" />
          Allianz Ayudhya service award
        </Pill>
      )}
    </div>
  )
}
