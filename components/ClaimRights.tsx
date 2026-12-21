import { Award } from "lucide-react"
import type { ClaimMode, Hospital } from "@/lib/hospitals-data"

const MODE_TEXT: Record<ClaimMode, string> = {
  cashless: "direct billing",
  payFirst: "pay first, claim back",
}

function Chip({ label, mode }: { label: string; mode: ClaimMode }) {
  const tone =
    mode === "cashless"
      ? "bg-emerald-50 text-emerald-700 border-emerald-100"
      : "bg-amber-50 text-amber-800 border-amber-100"
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full border text-xs ${tone}`}>
      {label}: {MODE_TEXT[mode]}
    </span>
  )
}

/**
 * What an Allianz Ayudhya individual health policy can use at this hospital,
 * from the company's life-insurance hospital search.
 */
export default function ClaimRights({ h }: { h: Hospital }) {
  const ind = h.claims.individual
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {ind && (ind.ipd || ind.opd) ? (
        <>
          {ind.ipd && <Chip label="Inpatient" mode={ind.ipd} />}
          {ind.opd && <Chip label="Outpatient" mode={ind.opd} />}
          {!ind.ipd && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full border border-slate-200 bg-slate-50 text-xs text-slate-500">
              Outpatient only
            </span>
          )}
        </>
      ) : (
        <span className="inline-flex items-center px-2 py-0.5 rounded-full border border-slate-200 bg-slate-50 text-xs text-slate-500">
          {h.claims.group || h.claims.accident
            ? "Group or accident cover only, not individual policies"
            : "Check with us before a visit"}
        </span>
      )}
      {ind?.checkup && (
        <span className="inline-flex items-center px-2 py-0.5 rounded-full border border-sky-100 bg-sky-50 text-xs text-navy-700">
          Pre-insurance health check
        </span>
      )}
      {h.allianzAward && (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-sky-100 bg-sky-50 text-xs text-navy-700">
          <Award className="w-3 h-3" />
          Allianz Ayudhya service award
        </span>
      )}
    </div>
  )
}
