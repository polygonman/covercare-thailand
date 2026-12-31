// The two ways a hospital visit gets paid, drawn side by side.
import type { LucideIcon } from "lucide-react"
import { Banknote, Building2, FileText, IdCard, Receipt, Wallet } from "lucide-react"
import { CARD } from "./bits"

type Step = { icon: LucideIcon; text: React.ReactNode }

const DIRECT: Step[] = [
  { icon: IdCard, text: "Show your policy" },
  { icon: Building2, text: "Hospital bills Allianz Ayudhya" },
  { icon: Wallet, text: <>You pay only what <strong>isn&apos;t covered</strong></> },
]
const BACK: Step[] = [
  { icon: Receipt, text: "You pay the hospital" },
  { icon: FileText, text: <>Send us the papers <strong>within 30 days</strong></> },
  { icon: Banknote, text: <>Money back, mostly in <strong>3 to 7 days</strong></> },
]

function Lane({ title, tone, steps }: { title: string; tone: string; steps: Step[] }) {
  return (
    <div className="rounded-3xl p-4 sm:p-6" style={CARD}>
      <h3 className="text-base sm:text-lg font-bold mb-4" style={{ color: "var(--navy-950)" }}>{title}</h3>
      <ol className="grid grid-cols-3 relative">
        <span aria-hidden className="absolute top-[23px] h-0.5" style={{ left: "16.6%", right: "16.6%", background: "var(--ink-200)" }} />
        {steps.map((s, i) => (
          <li key={i} className="relative flex flex-col items-center text-center px-1">
            <span className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: tone, color: "#fff", boxShadow: "0 0 0 4px #fff" }}><s.icon size={22} strokeWidth={1.75} aria-hidden /></span>
            <span className="text-[13px] sm:text-sm lg:text-base lg:leading-snug leading-snug mt-2.5" style={{ color: "var(--ink-700)" }}>{s.text}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default function ClaimPaths({ stacked }: { stacked?: boolean }) {
  return (
    <div>
      <div className={`grid md:grid-cols-2 gap-4 ${stacked ? "lg:grid-cols-1" : ""}`}>
        <Lane title="Hospital with direct billing" tone="var(--navy-700)" steps={DIRECT} />
        <Lane title="Any other hospital in Thailand" tone="var(--sky-700)" steps={BACK} />
      </div>
      <p className="text-sm mt-3" style={{ color: "var(--ink-600)" }}>
        Allianz Ayudhya has to approve direct billing each time. If it rechecks your medical history, a claim can take about 90 days. We help with the paperwork either way.
      </p>
    </div>
  )
}
