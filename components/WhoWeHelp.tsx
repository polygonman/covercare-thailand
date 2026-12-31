import Link from "next/link"
import { Building2, Laptop, Palmtree, Rocket } from "lucide-react"
import { CARD, Heading, WRAP } from "./visual/bits"

const segments = [
  { icon: Building2, title: "Corporate expats", desc: "On its own, or on top of your company plan" },
  { icon: Laptop, title: "Digital nomads and freelancers", desc: "If you live here on a valid visa" },
  { icon: Rocket, title: "Startup employees", desc: "Stay covered when you change jobs" },
  { icon: Palmtree, title: "Retirees", desc: "Join up to age 70" },
]

export default function WhoWeHelp() {
  return (
    <section id="segments" className="py-10 md:py-16 relative scroll-mt-20">
      <div className={WRAP}>
        <Heading>Who we help</Heading>
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 md:gap-4">
          {segments.map(({ icon: Icon, title, desc }) => (
            <li key={title} className="rounded-3xl p-4 sm:p-6" style={CARD}>
              <span className="w-11 h-11 rounded-2xl flex items-center justify-center" style={{ background: "var(--navy-100)", color: "var(--navy-700)" }}>
                <Icon size={22} strokeWidth={1.75} aria-hidden />
              </span>
              <h3 className="font-bold text-[15px] sm:text-base leading-snug mt-3" style={{ color: "var(--navy-950)" }}>{title}</h3>
              <p className="text-sm leading-snug mt-1" style={{ color: "var(--ink-600)" }}>{desc}</p>
            </li>
          ))}
        </ul>
        <p className="text-sm mt-4" style={{ color: "var(--ink-700)" }}>
          Need insurance for a visa? <Link href="/visa-insurance" className="font-semibold underline" style={{ color: "var(--navy-700)" }}>Check the rule for yours</Link>
        </p>
      </div>
    </section>
  )
}
