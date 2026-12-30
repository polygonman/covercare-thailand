"use client"

import Link from "next/link"
import { Award, BadgeCheck, Building2, Clock, ArrowRight, MessageCircle, Trophy } from "lucide-react"
import QuickRate from "@/components/QuickRate"
import WhatsAppLink from "./WhatsAppLink"
import LineLink from "./LineLink"
import { credentials } from "@/lib/credentials"

const trustStats = [
  { icon: Award, label: "Allianz Ayudhya Authorised" },
  ...(credentials.lifeAgentLicence
    ? [{ icon: BadgeCheck, label: `OIC licence no. ${credentials.lifeAgentLicence}` }]
    : []),
  ...(credentials.mdrt ? [{ icon: Trophy, label: "MDRT member" }] : []),
  { icon: Building2, label: "343 network hospitals" },
  { icon: Clock, label: "Direct billing at network hospitals" },
]

export default function Hero() {
  return (
    <section className="relative pt-36 pb-24 overflow-hidden">
      <div className="orbs" aria-hidden="true">
        <span className="orb a" />
        <span className="orb b" />
        <span className="orb c" />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* On phones the price tool comes right after the headline, so a real price shows on the first screen. */}
        <div className="grid md:grid-cols-2 gap-x-14 gap-y-8 md:gap-y-0 items-center">
          {/* Left: copy */}
          <div className="md:col-start-1 md:row-start-1 md:self-end">
            <div
              className="inline-flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-full mb-6 uppercase tracking-widest"
              style={{ background: "var(--navy-100)", color: "var(--navy-700)", border: "1px solid var(--navy-200)" }}
            >
              <Award size={11} /> Allianz Ayudhya · Authorised
            </div>

            <h1 className="text-4xl md:text-5xl font-black mb-5 leading-[1.05]" style={{ color: "var(--navy-950)", letterSpacing: "-0.04em" }}>
              Health insurance for<br />
              <span className="gradient-text">foreigners in Thailand.</span>
            </h1>

            <p className="text-lg leading-relaxed md:mb-8 max-w-lg" style={{ color: "var(--ink-600)" }}>
              A licensed Allianz Ayudhya advisor who speaks English. We help you pick the right plan with real prices, then stay with you for hospital visits and claims.
            </p>
          </div>

          {/* Right: real quick rate */}
          <div className="md:col-start-2 md:row-start-1 md:row-span-2">
            <QuickRate compact />
          </div>

          <div className="md:col-start-1 md:row-start-2 md:self-start">
            <div className="flex flex-wrap gap-3 mb-10">
              <Link
                href="/plans"
                className="flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white transition-all duration-150 hover:opacity-90"
                style={{ background: "var(--sky-500)", boxShadow: "var(--glow-sky-soft)" }}
              >
                See plans &amp; rates <ArrowRight size={14} strokeWidth={2.5} />
              </Link>
              <WhatsAppLink
                source="hero"
                href={`https://wa.me/66611965363?text=${encodeURIComponent("Hi! I'm interested in health insurance for foreigners in Thailand.")}`}
                className="flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-150 text-navy-800"
                style={{
                  background: "var(--glass-bg)",
                  backdropFilter: "var(--blur-md)",
                  WebkitBackdropFilter: "var(--blur-md)",
                  border: "1px solid var(--glass-border)",
                  boxShadow: "var(--glass-shadow)",
                }}
              >
                <MessageCircle size={15} /> WhatsApp Now
              </WhatsAppLink>
              <LineLink
                source="hero"
                href="https://line.me/ti/p/~@covercareTH"
                className="flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-150 text-navy-800"
                style={{
                  background: "var(--glass-bg)",
                  backdropFilter: "var(--blur-md)",
                  WebkitBackdropFilter: "var(--blur-md)",
                  border: "1px solid var(--glass-border)",
                  boxShadow: "var(--glass-shadow)",
                }}
              >
                <MessageCircle size={15} style={{ color: "#06C755" }} /> LINE
              </LineLink>
            </div>

            <div className="flex flex-wrap gap-5">
              {trustStats.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-1.5 text-sm text-ink-600">
                  <Icon size={14} style={{ color: "var(--sky-500)", flexShrink: 0 }} />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Meta pills */}
        <div className="flex flex-wrap gap-3 mt-10 justify-center md:justify-start">
          {["Real Allianz Ayudhya rates", "343 network hospitals", "Help with every claim"].map((label, i) => (
            <span
              key={i}
              className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full text-ink-700"
              style={{
                background: "var(--glass-bg)",
                backdropFilter: "var(--blur-md)",
                WebkitBackdropFilter: "var(--blur-md)",
                border: "1px solid var(--glass-border)",
              }}
            >
              {i === 0 && <span className="dot-live" />}
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
