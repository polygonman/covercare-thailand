import type { Metadata } from "next"
import Link from "next/link"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import FloatingCTA from "@/components/FloatingCTA"
import WhatsAppLink from "@/components/WhatsAppLink"
import { Headset, CreditCard, FileText, Stethoscope, Sparkles, Users, MessageCircle, Globe, Clock, ShieldCheck } from "lucide-react"

export const metadata: Metadata = {
  title: "What You Get as Our Client — Concierge, Cashless Claims & More",
  description:
    "Being our client means help at the hospital, direct billing at network hospitals across Thailand, help with claim documents, and advice on where to get treated, from a licensed Allianz Ayudhya advisor.",
  alternates: { canonical: "https://www.thaicovercare.com/services" },
}

const benefits = [
  { icon: Headset, title: "A Real Person to Call", desc: "Message us on WhatsApp or LINE with medical questions, help booking a hospital, or when something goes wrong. You don't have to navigate the Thai healthcare system alone." },
  { icon: CreditCard, title: "Cashless Claims Across Thailand", desc: "Direct billing at network hospitals across Thailand. Where your policy allows it, the hospital bills Allianz directly and we check the approval with them, so you only pay what your plan doesn't cover." },
  { icon: FileText, title: "Help With Claim Documents", desc: "Forms, receipts, medical reports: we help you prepare the documents and send the claim, so you're not doing paperwork in a second language." },
  { icon: Stethoscope, title: "Doctor & Hospital Consulting", desc: "Not sure where to go or who to see? We help you choose a hospital for your condition while you're here, not just at sign-up." },
  { icon: Sparkles, title: "Allianz Ayudhya Member Perks", desc: "As an Allianz Ayudhya customer you also get the company's own member privileges and activities, its 24-hour customer care centre and the My Allianz app for claims and policy details." },
  { icon: Users, title: "Someone Who Knows You", desc: "You deal with the same licensed advisor from your first question to your claims, not a new call-centre agent each time." },
]

const promises = [
  { icon: MessageCircle, label: "WhatsApp and LINE in English" },
  { icon: Globe, label: "English-speaking, expat-focused" },
  { icon: Clock, label: "Help with claims while your policy runs" },
  { icon: ShieldCheck, label: "Honest advice — we win when you stay covered" },
]

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="desk relative pt-28 md:pt-32 pb-16">
          <div className="relative max-w-[1100px] mx-auto px-4 sm:px-6">
            <h1 className="text-4xl md:text-[3.4rem] mb-5 leading-[1.04] max-w-3xl" style={{ color: "var(--navy-950)" }}>
              The policy is the start. The service is the difference.
            </h1>
            <p className="text-lg leading-relaxed max-w-2xl" style={{ color: "var(--ink-600)" }}>
              Anyone can sell you an Allianz Ayudhya plan. What you actually feel — every hospital visit, every claim, every late-night worry — is the service around it. Here&apos;s what being our client really means.
            </p>
          </div>
        </section>

        {/* Benefits grid */}
        <section className="py-12">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <ul className="grid md:grid-cols-2 gap-x-12">
              {benefits.map(({ title, desc }, i) => (
                <li key={title} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 py-6" style={{ borderTop: "1px solid var(--rule-warm)" }}>
                  <span className="text-sm pt-1" style={{ fontFamily: "var(--font-geist-mono), ui-monospace, monospace", color: "var(--ink-500)" }}>{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-lg mb-1" style={{ color: "var(--navy-900)" }}>{title}</h3>
                    <p className="text-[15px] leading-relaxed" style={{ color: "var(--ink-700)" }}>{desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Promise strip (dark, light text) */}
        <section className="py-12">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="rounded-[8px] p-8 md:p-10" style={{ background: "var(--board)" }}>
              <h2 className="text-2xl md:text-3xl font-semibold mb-6" style={{ color: "var(--on-board)", letterSpacing: "-0.02em" }}>
                What you can count on
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {promises.map(({ label }) => (
                  <p key={label} className="text-[15px] font-medium pt-3" style={{ color: "var(--navy-200)", borderTop: "1px solid var(--on-board-rule)" }}>{label}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Company consulting (B2B) */}
        <section className="py-12">
          <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
            <div className="stock rounded-[8px] p-8 md:p-10 flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1">
                <h2 className="text-2xl md:text-3xl font-semibold mt-2 mb-2" style={{ color: "var(--navy-950)", letterSpacing: "-0.02em" }}>Company insurance planning &amp; consulting</h2>
                <p className="text-base" style={{ color: "var(--ink-600)" }}>Running a business in Thailand? Ask about health and life cover for you and your staff. I&apos;ll tell you honestly what Allianz Ayudhya can offer for a business your size.</p>
              </div>
              <WhatsAppLink source="services_company" href={`https://wa.me/66611965363?text=${encodeURIComponent("Hi! I'd like to discuss company insurance planning for my business.")}`} className="flex items-center gap-2 px-6 min-h-[48px] rounded-[8px] text-sm font-medium whitespace-nowrap flex-shrink-0" style={{ background: "var(--whatsapp)", color: "var(--whatsapp-ink)", boxShadow: "var(--cast-stock)" }}>
                <MessageCircle size={16} strokeWidth={1.75} aria-hidden /> Talk to me directly
              </WhatsAppLink>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16">
          <div className="max-w-[900px] mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-semibold mb-4" style={{ color: "var(--navy-950)", letterSpacing: "-0.025em" }}>
              Looking after foreigners in Thailand, <span className="gradient-text">end to end.</span>
            </h2>
            <p className="text-lg mb-8 max-w-xl mx-auto" style={{ color: "var(--ink-600)" }}>
              See the plans and real rates, or message us and we&apos;ll take it from there.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/plans" className="flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white transition hover:opacity-90" style={{ background: "var(--sky-500)", boxShadow: "var(--glow-sky-soft)" }}>
                See plans &amp; rates
              </Link>
              <WhatsAppLink source="services_cta" href={`https://wa.me/66611965363?text=${encodeURIComponent("Hi! I'd like to know more about your service and the right plan for me.")}`} className="flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white transition hover:opacity-90" style={{ background: "var(--whatsapp)" }}>
                <MessageCircle size={16} strokeWidth={2.5} /> Chat on WhatsApp
              </WhatsAppLink>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingCTA />
    </>
  )
}
