"use client"

import Link from "next/link"
import { ArrowRight, MessageCircle } from "lucide-react"
import QuickRate from "@/components/QuickRate"
import WhatsAppLink from "./WhatsAppLink"
import LineLink from "./LineLink"
import { credentials } from "@/lib/credentials"

// Facts only: each line is checkable on the About page or the hospital list.
const facts = [
  "Allianz Ayudhya Authorised",
  ...(credentials.lifeAgentLicence ? [`OIC licence no. ${credentials.lifeAgentLicence}`] : []),
  ...(credentials.mdrt ? ["MDRT member"] : []),
  "343 network hospitals",
  "Direct billing at network hospitals",
]

export default function Hero() {
  return (
    <section className="desk relative pt-28 md:pt-32 pb-16 md:pb-24">
      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* On phones the quote sheet comes right after the headline, so a real price shows on the first screen. */}
        <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-x-14 gap-y-8 md:gap-y-0 items-center">
          <div className="md:col-start-1 md:row-start-1 md:self-end">
            <h1 className="text-[2.6rem] leading-[1.02] md:text-[3.6rem] mb-5" style={{ color: "var(--navy-950)" }}>
              Health insurance for foreigners in Thailand.
            </h1>
            <p className="text-lg leading-relaxed md:mb-8 max-w-md" style={{ color: "var(--ink-600)" }}>
              A licensed Allianz Ayudhya advisor who speaks English: real prices first, then help with every claim.
            </p>
          </div>

          <div className="md:col-start-2 md:row-start-1 md:row-span-2">
            <QuickRate compact />
          </div>

          <div className="md:col-start-1 md:row-start-2 md:self-start">
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <Link href="/plans" className="btn-ink text-sm">
                See plans &amp; rates <ArrowRight size={15} strokeWidth={2} aria-hidden />
              </Link>
              <WhatsAppLink
                source="hero"
                href={`https://wa.me/66611965363?text=${encodeURIComponent("Hi! I'm interested in health insurance for foreigners in Thailand.")}`}
                className="btn-card text-sm"
              >
                <MessageCircle size={15} strokeWidth={1.75} aria-hidden /> WhatsApp Now
              </WhatsAppLink>
            </div>
            <p className="text-sm mb-10" style={{ color: "var(--ink-500)" }}>
              Prefer LINE?{" "}
              <LineLink source="hero" href="https://line.me/ti/p/~@covercareTH" className="underline font-medium" style={{ color: "var(--navy-800)" }}>
                Message us on LINE
              </LineLink>
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 text-sm" style={{ color: "var(--ink-600)" }}>
              {facts.map((label) => (
                <li key={label} className="py-2" style={{ borderTop: "1px solid var(--rule-warm)" }}>
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
