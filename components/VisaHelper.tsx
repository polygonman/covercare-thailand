"use client"

import { useState } from "react"
import Link from "next/link"
import { MessageCircle, ExternalLink, CheckCircle2, AlertTriangle } from "lucide-react"
import WhatsAppLink from "@/components/WhatsAppLink"

// Official sources, checked 30 December 2026. Embassies and immigration offices have the final word.
type Visa = {
  id: string
  name: string
  rule: string[]
  source: { label: string; url: string }
  plans: { ok: boolean; text: string }[]
  note?: string
}

const VISAS: Visa[] = [
  {
    id: "oa",
    name: "Non-Immigrant O-A (retirement, 1 year)",
    rule: [
      "Health insurance from a Thai or foreign insurer, covering general illness.",
      "An insured sum of at least 3,000,000 THB or USD 100,000.",
    ],
    source: { label: "Ministry of Foreign Affairs checklist, as of 18 March 2024", url: "https://image.mfa.go.th/mfa/0/qcuTAU8W4b/Visa_requirement/Non_Imm_O-A__O-X_2024-03-17.pdf" },
    plans: [
      { ok: true, text: "All four of our plans have a yearly limit above 3,000,000 THB (฿8M and up)." },
      { ok: true, text: "Allianz Ayudhya is a Thai insurer. Ask us for the insurer document your embassy asks for." },
    ],
  },
  {
    id: "ox",
    name: "Non-Immigrant O-X (long stay, 5 + 5 years)",
    rule: [
      "Health insurance from an insurer in Thailand.",
      "Out-patient cover of at least 40,000 THB and in-patient cover of at least 400,000 THB a policy year.",
    ],
    source: { label: "Ministry of Foreign Affairs checklist, as of 18 March 2024", url: "https://image.mfa.go.th/mfa/0/qcuTAU8W4b/Visa_requirement/Non_Imm_O-A__O-X_2024-03-17.pdf" },
    plans: [
      { ok: true, text: "In-patient: every plan is far above 400,000 THB a year." },
      { ok: false, text: "Out-patient: Double Care and First Class Ultra ฿80M need the OPD add-on. First Class Ultra ฿100M includes OPD. Ask us which option meets the 40,000 THB amount." },
    ],
  },
  {
    id: "ltr",
    name: "Long-Term Resident (LTR), wealthy pensioner",
    rule: [
      "Health insurance covering hospital and medical treatment in Thailand of at least USD 50,000, with at least 10 months of cover left.",
      "Instead of insurance: Thai social security, or USD 100,000 kept in a bank for at least 12 months.",
    ],
    source: { label: "BOI LTR required documents, as of 6 November 2025", url: "https://ltr.boi.go.th/documents/Required-docs-Wealthy-Pensioners-06-11-2025.pdf" },
    plans: [
      { ok: true, text: "Every plan's yearly limit is above USD 50,000." },
      { ok: true, text: "Apply early enough that your policy has at least 10 months left when you submit." },
    ],
    note: "Other LTR categories have their own lists; check the BOI's documents for yours.",
  },
]

const wa = (t: string) => `https://wa.me/66611965363?text=${encodeURIComponent(t)}`

export default function VisaHelper() {
  const [id, setId] = useState("oa")
  const v = VISAS.find((x) => x.id === id)!
  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="Visa type">
        {VISAS.map((x) => (
          <button key={x.id} role="tab" aria-selected={x.id === id} type="button" onClick={() => setId(x.id)} className="px-4 py-2 rounded-full text-sm font-semibold transition-colors" style={{ background: x.id === id ? "var(--navy-800)" : "var(--ink-100)", color: x.id === id ? "var(--on-board)" : "var(--navy-800)" }}>
            {x.name.split(" (")[0]}
          </button>
        ))}
      </div>

      <div className="rounded-[8px] p-6 md:p-8" style={{ background: "var(--cotton)", border: "1px solid var(--ink-200)" }}>
        <h2 className="text-2xl font-semibold mb-4" style={{ color: "var(--navy-950)", letterSpacing: "-0.02em" }}>{v.name}</h2>
        <p className="eyebrow mb-2" style={{ color: "var(--sky-700)" }}>What the visa asks for</p>
        <ul className="space-y-2 mb-3 text-sm" style={{ color: "var(--ink-700)" }}>
          {v.rule.map((r) => <li key={r}>• {r}</li>)}
        </ul>
        <a href={v.source.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs underline mb-6" style={{ color: "var(--ink-600)" }}>
          Source: {v.source.label} <ExternalLink size={12} />
        </a>

        <p className="eyebrow mb-2" style={{ color: "var(--sky-700)" }}>How our plans fit</p>
        <ul className="space-y-3 mb-4">
          {v.plans.map((p) => (
            <li key={p.text} className="flex gap-2.5 text-sm" style={{ color: "var(--ink-700)" }}>
              {p.ok ? <CheckCircle2 size={18} className="shrink-0" style={{ color: "var(--color-success)" }} /> : <AlertTriangle size={18} className="shrink-0" style={{ color: "var(--ink-700)" }} />}
              <span>{p.text}</span>
            </li>
          ))}
        </ul>
        {v.note && <p className="text-xs mb-4" style={{ color: "var(--ink-600)" }}>{v.note}</p>}

        <div className="flex flex-wrap gap-3 pt-2">
          <WhatsAppLink source="visa_helper" href={wa(`Hi! I'm applying for a ${v.name.split(" (")[0]} visa. Which plan meets the insurance rule?`)} className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white" style={{ background: "var(--whatsapp)" }}>
            <MessageCircle size={15} /> Check my visa with us
          </WhatsAppLink>
          <Link href="/plans" className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold" style={{ background: "var(--ink-100)", color: "var(--navy-800)" }}>See plans &amp; prices</Link>
        </div>
      </div>
    </div>
  )
}
