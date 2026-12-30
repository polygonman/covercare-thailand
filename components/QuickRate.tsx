"use client"

import { useState } from "react"
import Link from "next/link"
import { MessageCircle, ArrowRight, Check, CalendarClock } from "lucide-react"
import { PLANS, annualPremium, opdPremium, mainContract, thb, RIDERS, OPD_MDC_CAPS, type Gender } from "@/lib/quickRates"

const WA = "66611965363"

export default function QuickRate({ compact = false }: { compact?: boolean }) {
  const [product, setProduct] = useState<"mdc" | "fc">("mdc")
  const tiers = PLANS.filter((p) => p.product === product)
  const [planId, setPlanId] = useState("mdc15")
  const [age, setAge] = useState(35)
  const [gender, setGender] = useState<Gender>("m")
  const [opd, setOpd] = useState(false)
  const [opdCap, setOpdCap] = useState(1000)
  const [riders, setRiders] = useState<string[]>([])

  const plan = PLANS.find((p) => p.id === planId) ?? tiers[0]
  const activePlan = plan.product === product ? plan : tiers[Math.min(1, tiers.length - 1)]
  const ipd = annualPremium(activePlan.id, age, gender) ?? 0
  const opdPrem = opd ? (opdPremium(activePlan, age, gender, opdCap) ?? 0) : 0
  const main = mainContract(age, gender, activePlan.id)
  const mainPrem = main?.premium ?? 0
  const total = mainPrem + ipd + opdPrem

  function toggleRider(r: string) {
    setRiders((cur) => (cur.includes(r) ? cur.filter((x) => x !== r) : [...cur, r]))
  }
  function switchProduct(p: "mdc" | "fc") {
    setProduct(p)
    setPlanId(p === "mdc" ? "mdc15" : "fc80")
  }

  const opdLabel = activePlan.product === "mdc" ? `฿${opdCap.toLocaleString()}/visit` : "as-charged"
  const lines = [
    `Hi! I'd like a real quote — here's the plan I built:`,
    `• ${activePlan.productName} ${activePlan.tier} (${activePlan.coverageLabel.replace(" / year", "/yr")}, ${activePlan.network})`,
    `• Incl. required main contract (Whole Life 99/20) ≈ ${thb(mainPrem)}/yr`,
    `• Age ${age}, ${gender === "m" ? "male" : "female"}`,
    opd ? `• + OPD (${opdLabel}) ≈ ${thb(opdPrem)}/yr` : null,
    riders.length ? `• + Riders: ${riders.join(", ")}` : null,
    `Indicative annual total I saw: ${thb(total)}${riders.length ? " (before riders priced)" : ""}.`,
  ].filter(Boolean)
  const wa = `https://wa.me/${WA}?text=` + encodeURIComponent(lines.join("\n"))

  // A choice of two to four is a groove pressed into the cotton, with a card riding in it to the chosen stop.
  const groove = "flex gap-1 p-1 rounded-[12px]"
  const grooveStyle: React.CSSProperties = { boxShadow: "var(--press-groove)", background: "var(--paper-2)" }
  const stop = (active: boolean): React.CSSProperties =>
    active
      ? { background: "var(--cotton)", color: "var(--navy-900)", boxShadow: "var(--edge-stock), var(--cast-stock)" }
      : { background: "transparent", color: "var(--ink-600)" }
  const stopClass = "flex-1 min-h-[36px] px-3 text-[13px] rounded-[8px] font-medium border-0 cursor-pointer transition-[background-color,box-shadow,color] duration-200"
  const label = "text-[13px] font-medium"
  const labelStyle: React.CSSProperties = { color: "var(--ink-500)" }
  const fig: React.CSSProperties = { fontFamily: "var(--font-geist-mono), ui-monospace, monospace", fontVariantNumeric: "tabular-nums" }

  return (
    <div className="stock rounded-[8px] p-5 sm:p-7 flex flex-col gap-5">
      <div className="flex items-baseline justify-between gap-4 pb-4" style={{ borderBottom: "1px solid var(--rule-warm)" }}>
        <span className="text-base font-semibold" style={{ color: "var(--navy-950)" }}>Build your plan</span>
        <span className="text-[13px]" style={labelStyle}>Annual price, Allianz Ayudhya rates</span>
      </div>

      {/* Product */}
      <div className={groove} style={grooveStyle} role="group" aria-label="Plan">
        <button type="button" aria-pressed={product === "mdc"} onClick={() => switchProduct("mdc")} className={stopClass} style={stop(product === "mdc")}>My Double Care</button>
        <button type="button" aria-pressed={product === "fc"} onClick={() => switchProduct("fc")} className={stopClass} style={stop(product === "fc")}>First Class Ultra</button>
      </div>

      {product === "mdc" && (
        <Link href="/plans/my-double-care-15m" className="flex items-start gap-2 text-[13px] no-underline hover:underline" role="note" style={{ color: "var(--ink-700)", lineHeight: 1.45 }}>
          <CalendarClock size={16} strokeWidth={1.5} className="shrink-0 mt-px" aria-hidden style={{ color: "var(--navy-700)" }} />
          <span>Double Care is open to new applicants until April 2027. Starting early is still wise, as health can change.</span>
        </Link>
      )}

      {/* Coverage */}
      <div className="flex flex-col gap-2">
        <span className={label} style={labelStyle}>Coverage a year</span>
        <div className={groove} style={grooveStyle} role="group" aria-label="Coverage a year">
          {tiers.map((t) => (
            <button key={t.id} type="button" aria-pressed={activePlan.id === t.id} onClick={() => setPlanId(t.id)} className={stopClass} style={stop(activePlan.id === t.id)}>
              {t.coverageLabel.replace(" / year", "")}
            </button>
          ))}
        </div>
      </div>

      {/* Gender + Age */}
      <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 items-end">
        <div className="flex flex-col gap-2">
          <span className={label} style={labelStyle}>Gender</span>
          <div className={groove} style={grooveStyle} role="group" aria-label="Gender">
            <button type="button" aria-pressed={gender === "m"} onClick={() => setGender("m")} className={stopClass} style={stop(gender === "m")}>Male</button>
            <button type="button" aria-pressed={gender === "f"} onClick={() => setGender("f")} className={stopClass} style={stop(gender === "f")}>Female</button>
          </div>
        </div>
        <div className="flex flex-col gap-3 pb-2">
          <div className="flex justify-between items-baseline">
            <label htmlFor="qr-age" className={label} style={labelStyle}>Age</label>
            <span className="text-lg" style={{ ...fig, color: "var(--navy-900)" }}>{age}</span>
          </div>
          <input id="qr-age" type="range" min={11} max={70} value={age} onChange={(e) => setAge(+e.target.value)} className="slider" style={{ "--fill": `${((age - 11) / (70 - 11)) * 100}%` } as React.CSSProperties} />
        </div>
      </div>

      {/* OPD */}
      <div className="flex flex-col gap-2">
        <button type="button" aria-pressed={opd} onClick={() => setOpd(!opd)} className="flex items-center gap-3 py-1 border-0 bg-transparent cursor-pointer text-left">
          <span className="w-5 h-5 rounded-[5px] flex items-center justify-center shrink-0" style={opd ? { background: "var(--board)", color: "var(--on-board)" } : { boxShadow: "var(--press-groove)", background: "var(--paper-2)", color: "transparent" }}>
            <Check size={13} strokeWidth={2.5} aria-hidden />
          </span>
          <span>
            <span className="block text-sm font-medium" style={{ color: "var(--navy-900)" }}>Add OPD (out-patient)</span>
            <span className="block text-[13px]" style={labelStyle}>
              {activePlan.product === "mdc" ? "Choose your per-visit limit" : "As-charged out-patient cover"}
            </span>
          </span>
        </button>
        {opd && activePlan.product === "mdc" && (
          <div className="flex flex-col gap-2 pl-8">
            <span className={label} style={labelStyle}>OPD cover per visit</span>
            <div className={groove + " flex-wrap"} style={grooveStyle} role="group" aria-label="OPD cover per visit">
              {OPD_MDC_CAPS.map((c) => (
                <button key={c} type="button" aria-pressed={opdCap === c} onClick={() => setOpdCap(c)} className={stopClass} style={stop(opdCap === c)}>
                  ฿{c.toLocaleString()}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {!compact && (
        <div className="flex flex-col gap-2">
          <span className={label} style={labelStyle}>Optional riders (we&apos;ll price these for you)</span>
          <div className="flex flex-wrap gap-2">
            {RIDERS.map((r) => (
              <button key={r} type="button" aria-pressed={riders.includes(r)} onClick={() => toggleRider(r)} className="min-h-[36px] px-3 text-[13px] rounded-[8px] font-medium border-0 cursor-pointer" style={riders.includes(r) ? { background: "var(--board)", color: "var(--on-board)" } : { background: "var(--cotton)", color: "var(--navy-900)", boxShadow: "var(--edge-stock)" }}>
                {riders.includes(r) ? "Added: " : "Add "}{r}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* The quote, set like an invoice */}
      <div className="pt-4" style={{ borderTop: "1px solid var(--color-rule-2)" }}>
        <dl className="flex flex-col gap-1.5 text-[13px]" style={{ color: "var(--ink-600)" }}>
          <div className="flex justify-between gap-4"><dt>Main contract (Whole Life A99/20)</dt><dd style={fig}>{thb(mainPrem)}</dd></div>
          <div className="flex justify-between gap-4"><dt>{activePlan.coverageLabel.replace(" / year", "")} in-patient, {activePlan.network.toLowerCase()}</dt><dd style={fig}>{thb(ipd)}</dd></div>
          {opd && <div className="flex justify-between gap-4"><dt>OPD ({opdLabel})</dt><dd style={fig}>{thb(opdPrem)}</dd></div>}
          {riders.length > 0 && <div className="flex justify-between gap-4"><dt>{riders.length} rider{riders.length > 1 ? "s" : ""}</dt><dd>priced on request</dd></div>}
        </dl>
        <div className="flex items-end justify-between gap-4 mt-4">
          <span className="text-sm font-medium" style={{ color: "var(--ink-600)" }}>Estimated total a year</span>
          <span className="text-[2.4rem] leading-[0.9] font-semibold" style={{ color: "var(--navy-950)", letterSpacing: "-0.04em" }}>{thb(total)}</span>
        </div>
      </div>

      {/* CTAs */}
      <div className="flex flex-col gap-2">
        <a href={wa} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full min-h-[48px] rounded-[8px] text-sm font-medium transition-[transform,box-shadow] duration-200 hover:-translate-y-px" style={{ background: "var(--whatsapp)", boxShadow: "var(--cast-stock)", color: "var(--whatsapp-ink)" }}>
          <MessageCircle size={16} strokeWidth={1.75} aria-hidden /> Send my plan &amp; get a real quote
        </a>
        {!compact && (
          <Link href="/#contact" className="btn-card justify-center w-full text-sm">
            Or request a callback <ArrowRight size={15} strokeWidth={2} aria-hidden />
          </Link>
        )}
      </div>
      <p className="text-xs" style={{ color: "var(--ink-500)", lineHeight: 1.5 }}>
        All-in annual premium from current Allianz Ayudhya rates for a standard-occupation healthy applicant (new business, age 11–70). Includes the minimum required Whole Life A99/20 main contract. Rider prices confirmed on request. Final premium is set after underwriting. Annual premium only — we don&apos;t bill monthly.
      </p>
    </div>
  )
}
