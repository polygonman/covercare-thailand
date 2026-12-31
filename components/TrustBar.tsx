import { BadgeCheck, Building2, MessageCircle, Trophy } from "lucide-react"
import { credentials } from "@/lib/credentials"

const items = [
  { icon: BadgeCheck, label: "Licensed advisor", sub: `OIC no. ${credentials.lifeAgentLicence}` },
  { icon: Trophy, label: "MDRT member", sub: `No. ${credentials.mdrt}` },
  { icon: Building2, label: "343 hospitals", sub: "in the network" },
  { icon: MessageCircle, label: "In English", sub: "on WhatsApp and LINE" },
]

export default function TrustBar() {
  return (
    <section style={{ background: "var(--glass-bg-tinted)", borderTop: "1px solid var(--glass-border)", borderBottom: "1px solid var(--glass-border)" }}>
      <ul className="max-w-[75rem] mx-auto px-4 sm:px-6 py-4 md:py-6 grid grid-cols-2 md:grid-cols-4 gap-x-3 gap-y-3.5">
        {items.map(({ icon: Icon, label, sub }) => (
          <li key={label} className="flex items-center gap-2.5 min-w-0">
            <Icon size={22} strokeWidth={1.75} aria-hidden className="shrink-0" style={{ color: "var(--sky-700)" }} />
            <span className="leading-tight min-w-0">
              <strong className="block text-sm md:text-base" style={{ color: "var(--navy-900)" }}>{label}</strong>
              <span className="block text-xs md:text-sm mt-0.5" style={{ color: "var(--ink-600)" }}>{sub}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
