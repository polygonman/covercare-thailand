// What the plan pays, in three groups a visitor can take in at a glance.
import { Check, Gauge, X } from "lucide-react"
import type { CoverItem, PlanVisual } from "@/lib/planVisuals"
import { CARD, Fold } from "./bits"

function Band({ icon, color, bg, title, children }: { icon: React.ReactNode; color: string; bg: string; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl p-4 sm:p-6 h-full flex flex-col" style={CARD}>
      <h3 className="flex items-center gap-2.5 text-base sm:text-lg font-bold mb-3" style={{ color: "var(--navy-950)" }}>
        <span className="w-7 h-7 rounded-full flex items-center justify-center shrink-0" style={{ background: bg, color }}>{icon}</span>
        {title}
      </h3>
      {children}
    </div>
  )
}

const Tile = ({ it, muted }: { it: CoverItem; muted?: boolean }) => (
  <li className={`flex flex-col items-center justify-center text-center gap-1.5 rounded-2xl px-1.5 py-3 ${muted ? "lg:px-3" : ""}`} style={{ background: muted ? "var(--ink-50)" : "var(--sky-50)" }}>
    <it.icon size={24} strokeWidth={1.75} aria-hidden style={{ color: muted ? "var(--ink-500)" : "var(--navy-700)" }} />
    <span className="text-[13px] md:text-sm md:leading-tight font-medium leading-tight" style={{ color: "var(--navy-900)" }}>{it.label}</span>
    {it.note && <span className="text-xs leading-tight" style={{ color: "var(--ink-600)" }}>{it.note}</span>}
  </li>
)

export default function CoverGrid({ v }: { v: PlanVisual }) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_0.9fr] gap-4">
      <Band icon={<Check size={17} strokeWidth={3} aria-hidden />} color="#15803D" bg="#DCFCE7" title={`Paid at actual cost, within ฿${v.limit.base}M a year`}>
        <ul className="grid grid-cols-3 gap-2 flex-1">{v.full.map((it) => <Tile key={it.label} it={it} />)}</ul>
      </Band>
      <Band icon={<Gauge size={16} strokeWidth={2.5} aria-hidden />} color="#92400E" bg="#FEF3C7" title="Paid up to a limit">
        <ul className="flex-1 flex flex-col justify-between">
          {v.capped.map((it, i) => (
            <li key={it.label} className="flex items-center gap-3 py-2.5" style={i ? { borderTop: "1px solid var(--ink-200)" } : undefined}>
              <it.icon size={20} strokeWidth={1.75} aria-hidden className="shrink-0" style={{ color: "var(--navy-700)" }} />
              <span className="text-sm flex-1" style={{ color: "var(--navy-900)" }}>{it.label}</span>
              <span className="text-right leading-tight">
                <strong className="block text-base" style={{ color: "var(--navy-900)" }}>{it.value}</strong>
                <span className="text-xs" style={{ color: "var(--ink-600)" }}>{it.note}</span>
              </span>
            </li>
          ))}
        </ul>
      </Band>
      <div className="md:col-span-2 lg:col-span-1">
        <Band icon={<X size={16} strokeWidth={3} aria-hidden />} color="#B42318" bg="#FEE4E2" title="Not in this plan">
          <ul className="grid grid-cols-3 lg:grid-cols-1 gap-2 flex-1">{v.not.map((it) => <Tile key={it.label} it={it} muted />)}</ul>
          <Fold label="More that isn't covered" className="mt-3">
            <ul className="list-disc pl-5 space-y-1.5">{v.moreExclusions.map((t) => <li key={t}>{t}</li>)}</ul>
            <p className="mt-3">These are examples from the brochure. The policy has the full list.</p>
          </Fold>
        </Band>
      </div>
    </div>
  )
}
