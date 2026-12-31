import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { hospitals, NETWORK_LIST_DATE_LABEL } from "@/lib/hospitals-data"
import ClaimPaths from "./visual/ClaimPaths"
import { CARD, Heading, WRAP } from "./visual/bits"

// Facts only: both counts come from the hospital data.
const NETWORK = hospitals.length
const DIRECT_IPD = hospitals.filter((h) => h.claims.individual?.ipd === "cashless").length

export default function Services() {
  return (
    <section id="services" className="py-10 md:py-16 relative scroll-mt-20" style={{ background: "#fff" }}>
      <div className={WRAP}>
        <Heading>If you need a hospital</Heading>
        <ClaimPaths />
        <div className="rounded-3xl p-4 sm:p-6 mt-4 md:mt-6 md:grid md:grid-cols-[1fr_auto] md:items-center md:gap-x-12" style={CARD}>
          <div>
          <p className="text-base lg:text-lg" style={{ color: "var(--ink-700)" }}>
            <strong className="text-2xl lg:text-4xl font-black" style={{ color: "var(--navy-900)", letterSpacing: "-0.02em" }}>{DIRECT_IPD} of {NETWORK}</strong> network hospitals bill Allianz Ayudhya directly for hospital stays on personal plans.
          </p>
          <span className="flex gap-0.5 h-4 mt-3" aria-hidden>
            <span style={{ flex: DIRECT_IPD, background: "var(--navy-700)", borderRadius: "4px 0 0 4px" }} />
            <span style={{ flex: NETWORK - DIRECT_IPD, background: "var(--ink-200)", borderRadius: "0 4px 4px 0" }} />
          </span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-4 mt-2 md:mt-0 md:flex-col md:items-start md:justify-center">
            <Link href="/hospitals" className="inline-flex items-center gap-1.5 min-h-11 font-semibold" style={{ color: "var(--navy-700)" }}>
              Check your hospital <ArrowRight size={16} aria-hidden />
            </Link>
            <span className="text-xs" style={{ color: "var(--ink-600)" }}>Checked {NETWORK_LIST_DATE_LABEL}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
