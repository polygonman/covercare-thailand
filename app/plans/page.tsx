import type { Metadata } from "next"
import Link from "next/link"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import FloatingCTA from "@/components/FloatingCTA"
import WhatsAppLink from "@/components/WhatsAppLink"
import { PLAN_CONTENT, brochureEnNote } from "@/lib/planContent"
import LastChanceNotice from "@/components/LastChanceNotice"
import { annualPremium, mainContract, thb } from "@/lib/quickRates"
import { ArrowRight, FileDown, MessageCircle, Check, Languages } from "lucide-react"

export const metadata: Metadata = {
  title: "Allianz Health Plans for Foreigners in Thailand — Plans & Rates",
  description:
    "Our four best Allianz Ayudhya health plans for expats: My Double Care ฿8M (budget), ฿15M (overall), and My First Class Ultra ฿80M & ฿100M. Real all-in annual rates, brochures and full details.",
  alternates: { canonical: "https://www.thaicovercare.com/plans" },
}

const wa = (t: string) => `https://wa.me/66611965363?text=${encodeURIComponent(t)}`

function refPrice(engineId: string): number {
  const ipd = annualPremium(engineId, 35, "m") ?? 0
  const m = mainContract(35, "m", engineId)
  return ipd + (m?.premium ?? 0)
}

export default function PlansPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="relative pt-28 md:pt-32 pb-12">
          <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
            <h1 className="text-4xl md:text-[3.4rem] mb-5 leading-[1.04] max-w-2xl" style={{ color: "var(--navy-950)" }}>
              The plans we&apos;d <span className="gradient-text">actually recommend.</span>
            </h1>
            <p className="text-lg leading-relaxed max-w-2xl" style={{ color: "var(--ink-600)" }}>
              Out of the full Allianz Ayudhya range, these are the four we put foreigners in most often — one for every priority. Real all-in annual rates. We never bill monthly.
            </p>
          </div>
        </section>

        <section className="pb-20">
          <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
            <div className="grid md:grid-cols-2 gap-6">
              {PLAN_CONTENT.map((p) => (
                <div key={p.slug} className="stock rounded-[8px] overflow-hidden flex flex-col">
                  {/* Header: the plan's name and limit set on the sheet, no stock photo */}
                  <Link href={`/plans/${p.slug}`} className="block px-6 pt-6 pb-5 hover:underline decoration-[var(--color-accent-2)] underline-offset-4" style={{ borderBottom: "1px solid var(--rule-warm)" }}>
                    <span className="block text-sm font-medium mb-2" style={{ color: "var(--ink-500)" }}>{p.tagline}</span>
                    <span className="block text-2xl font-semibold" style={{ color: "var(--navy-950)", letterSpacing: "-0.03em" }}>{p.shortName}</span>
                    <span className="block text-sm mt-1" style={{ color: "var(--ink-600)" }}>{p.coverageLabel}, {p.network}</span>
                  </Link>
                  {/* Body */}
                  <div className="p-6 flex flex-col gap-4 flex-1">
                    {p.notice && (
                      <LastChanceNotice title={p.notice.title} body={p.notice.body} planName={p.name} source="plans_card_last_chance" compact />
                    )}
                    <p className="text-sm leading-relaxed" style={{ color: "var(--ink-600)" }}>{p.positioning}</p>
                    <div>
                      <div className="text-[13px] text-ink-500">All-in from, e.g. age 35 male</div>
                      <div className="text-2xl font-semibold text-navy-950" style={{ letterSpacing: "-0.03em" }}>{thb(refPrice(p.engineId))} <span className="text-sm font-medium text-ink-500">/ year</span></div>
                    </div>
                    <div className="mt-auto flex flex-col gap-2">
                      <Link href={`/plans/${p.slug}`} className="btn-ink justify-center w-full text-sm">
                        See full details <ArrowRight size={14} strokeWidth={2.5} />
                      </Link>
                      <div className="flex gap-2">
                        <a href={p.brochure} target="_blank" rel="noopener noreferrer" className="btn-card flex-1 justify-center text-sm" style={{ paddingInline: 12 }}>
                          <FileDown size={13} /> {p.brochureEn ? "Brochure (Thai)" : "Brochure"}
                        </a>
                        <WhatsAppLink source="plans_card" href={wa(`Hi! I'm interested in ${p.name}. Could you send a real quote?`)} className="flex-1 flex items-center justify-center gap-1.5 min-h-[48px] rounded-[8px] text-sm font-medium" style={{ background: "var(--whatsapp)", color: "var(--whatsapp-ink)", boxShadow: "var(--cast-stock)" }}>
                          <MessageCircle size={13} /> Quote
                        </WhatsAppLink>
                      </div>
                      {p.brochureEn && (
                        <a href={p.brochureEn} target="_blank" rel="noopener noreferrer" title={brochureEnNote(p)} className="flex items-center justify-center gap-1.5 text-xs font-semibold underline-offset-2 hover:underline" style={{ color: "var(--navy-700)" }}>
                          <Languages size={13} /> {p.brochureEnSource === "translation" ? "English brochure (translation)" : "English brochure (Allianz Ayudhya)"}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Not sure */}
            <div className="mt-10 rounded-[8px] p-8 flex flex-col md:flex-row items-center justify-between gap-5" style={{ background: "var(--board)" }}>
              <div>
                <h2 className="text-2xl font-semibold mb-1" style={{ color: "var(--on-board)", letterSpacing: "-0.02em" }}>Not sure which fits you?</h2>
                <p className="text-sm" style={{ color: "var(--navy-300)" }}>Tell us your age and what matters most — we&apos;ll recommend the right plan and send a real, all-in quote. No pressure.</p>
                <div className="flex flex-wrap gap-4 mt-3 text-xs" style={{ color: "var(--navy-200)" }}>
                  {["Real all-in annual rates", "Honest advice", "WhatsApp or LINE"].map((t) => (
                    <span key={t} className="flex items-center gap-1.5"><Check size={14} style={{ color: "var(--navy-300)" }} aria-hidden /> {t}</span>
                  ))}
                </div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <WhatsAppLink source="plans_not_sure" href={wa("Hi! Help me pick the right health plan — here's my age and what matters to me:")} className="flex items-center gap-2 px-6 min-h-[48px] rounded-[8px] text-sm font-medium whitespace-nowrap" style={{ background: "var(--whatsapp)", color: "var(--whatsapp-ink)" }}>
                  <MessageCircle size={16} strokeWidth={2.5} /> WhatsApp us
                </WhatsAppLink>
                <Link href="/#contact" className="btn-card text-sm whitespace-nowrap">
                  Contact form
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingCTA />
    </>
  )
}
