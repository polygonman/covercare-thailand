"use client"

import Link from "next/link"
import { ArrowRight, CalendarClock, Check, MessageCircle } from "lucide-react"
import QuickRate from "@/components/QuickRate"
import WhatsAppLink from "./WhatsAppLink"
import LineLink from "./LineLink"
import { PickProvider, usePick } from "./visual/pick"
import AgeSexPicker from "./visual/AgeSexPicker"
import PlanLadder from "./visual/PlanLadder"
import { Fold, waLink } from "./visual/bits"

export default function Hero({ direct, network }: { direct: number; network: number }) {
  const points = [
    "Real Allianz Ayudhya prices, before you talk to anyone",
    `${direct} of ${network} network hospitals bill Allianz Ayudhya directly for hospital stays`,
    "One advisor for your application, hospital visits and claims",
  ]
  return (
    <section className="relative pt-28 md:pt-36 pb-12 md:pb-20 overflow-hidden">
      <div className="orbs" aria-hidden="true">
        <span className="orb a" />
        <span className="orb b" />
        <span className="orb c" />
      </div>

      <PickProvider>
        <div className="relative z-10 max-w-[75rem] mx-auto px-4 sm:px-6 grid lg:grid-cols-[0.9fr_1.1fr] gap-x-10 xl:gap-x-14 gap-y-7 items-center">
          <div className="md:max-lg:flex md:max-lg:items-end md:max-lg:justify-between md:max-lg:gap-6">
            <div>
            <h1 className="text-4xl md:text-5xl lg:text-[2.6rem] xl:text-5xl font-black mb-4 leading-[1.05]" style={{ color: "var(--navy-950)", letterSpacing: "-0.04em" }}>
              Health insurance for<br />
              <span className="gradient-text">foreigners in Thailand.</span>
            </h1>
            <p className="text-lg leading-relaxed max-w-md" style={{ color: "var(--ink-600)" }}>
              Allianz Ayudhya plans, explained in English by a licensed advisor.
            </p>
            <ul className="hidden lg:grid gap-3 mt-7">
              {points.map((t) => (
                <li key={t} className="flex gap-3 text-base xl:text-lg leading-snug" style={{ color: "var(--navy-900)" }}>
                  <Check size={22} strokeWidth={3} aria-hidden className="shrink-0" style={{ color: "#15803D" }} />{t}
                </li>
              ))}
            </ul>
            </div>
            <div className="hidden md:block md:max-lg:max-w-[17rem] lg:mt-8"><Ask /></div>
          </div>

          <div className="rounded-[28px] p-4 sm:p-6" style={{ background: "var(--glass-bg-strong)", backdropFilter: "var(--blur-lg)", WebkitBackdropFilter: "var(--blur-lg)", border: "1px solid var(--glass-border)", boxShadow: "var(--glass-shadow-lg)" }}>
            <h2 className="text-lg font-bold mb-3" style={{ color: "var(--navy-950)" }}>See your price</h2>
            <AgeSexPicker />
            <div className="mt-3"><PlanLadder /></div>
            <p className="flex items-start gap-2 text-sm mt-3" style={{ color: "#9A3412" }}>
              <CalendarClock size={16} aria-hidden className="shrink-0 mt-0.5" /> Double Care is open to new applicants until April 2027. Health can change, so start early.
            </p>
            <p className="text-xs mt-2" style={{ color: "var(--ink-600)", lineHeight: 1.5 }}>
              Estimates for a healthy person in a standard job, with the required Whole Life A99/20 policy included. Allianz Ayudhya sets the final price after it reviews your health.
            </p>
            <Fold label="More plan sizes, and clinic visits" className="mt-3">
              <QuickRate compact />
            </Fold>
          </div>

          <div className="md:hidden"><Ask /></div>
        </div>
      </PickProvider>
    </section>
  )
}

function Ask() {
  const { pick } = usePick()
  return (
    <div className="flex flex-wrap gap-3">
      <WhatsAppLink
        source="hero"
        href={waLink(`Hi! I'm ${pick.age}, ${pick.gender === "m" ? "male" : "female"}, and living in Thailand. Which Allianz health plan would fit me?`)}
        className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 min-h-12 px-6 rounded-full text-base font-semibold text-white whitespace-nowrap"
        style={{ background: "#15803D" }}
      >
        <MessageCircle size={18} aria-hidden /> Which one fits me?
      </WhatsAppLink>
      <LineLink source="hero" href="https://line.me/ti/p/~@covercareTH" className="inline-flex items-center justify-center gap-2 min-h-12 px-6 rounded-full text-base font-semibold text-navy-800" style={{ background: "#fff", border: "1px solid var(--ink-200)" }}>
        <MessageCircle size={18} aria-hidden style={{ color: "#06C755" }} /> LINE
      </LineLink>
      <Link href="/plans" className="inline-flex items-center gap-1.5 min-h-12 px-2 text-base font-semibold" style={{ color: "var(--navy-700)" }}>
        All plans <ArrowRight size={16} aria-hidden />
      </Link>
    </div>
  )
}
