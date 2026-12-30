import type { Metadata } from "next"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import FloatingCTA from "@/components/FloatingCTA"
import VisaHelper from "@/components/VisaHelper"

export const metadata: Metadata = {
  title: "Health Insurance Rules by Thai Visa — O-A, O-X and LTR",
  description:
    "What health insurance the O-A, O-X and LTR visas ask for, from official Thai government sources, and how Allianz Ayudhya plans fit each rule.",
  alternates: { canonical: "https://www.thaicovercare.com/visa-insurance" },
}

export default function VisaInsurancePage() {
  return (
    <>
      <Navbar />
      <main className="pt-28 pb-16" style={{ background: "var(--ink-50)" }}>
        <div className="max-w-[900px] mx-auto px-4 sm:px-6">
          <span className="eyebrow" style={{ color: "var(--sky-700)" }}>/ Visa insurance check</span>
          <h1 className="text-4xl md:text-5xl font-black mt-3 mb-4" style={{ color: "var(--navy-950)", letterSpacing: "-0.035em", lineHeight: 1.05 }}>
            Which insurance does your visa need?
          </h1>
          <p className="text-lg mb-3" style={{ color: "var(--ink-700)" }}>
            Pick your visa to see the insurance rule, where it comes from and how our plans fit.
          </p>
          <p className="text-sm mb-8 rounded-2xl p-4" style={{ color: "var(--ink-700)", background: "#fff", border: "1px solid var(--ink-200)" }}>
            Rules checked on official Thai government sources on 30 December 2026. They can change, and the embassy or immigration office handling your application has the final word.
          </p>
          <VisaHelper />
          <p className="text-sm mt-8" style={{ color: "var(--ink-600)" }}>
            Other visas, such as work, study or a non-O based on marriage, may have different or no insurance rules. Tell us your visa and we&apos;ll check with you.
          </p>
        </div>
      </main>
      <Footer />
      <FloatingCTA />
    </>
  )
}
