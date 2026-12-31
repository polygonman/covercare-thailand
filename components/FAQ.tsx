"use client"

import { useState } from "react"
import { ChevronDown, MessageCircle } from "lucide-react"
import WhatsAppLink from "./WhatsAppLink"
import { annualPremium, mainContract, thb } from "@/lib/quickRates"

// All-in yearly price for a healthy 35-year-old man, from the rate engine.
const allIn = (id: string) => (annualPremium(id, 35, "m") ?? 0) + (mainContract(35, "m")?.premium ?? 0)

const faqs = [
  {
    q: "Do I need a work permit to get health insurance in Thailand?",
    a: "No, a work permit isn't required. To apply, you need to be in Thailand with a valid visa and a Thai phone number, and Allianz Ayudhya reviews your health answers before it accepts you. Tell me your visa type and I'll confirm what you can apply for.",
  },
  {
    q: "Can I use my insurance at any hospital?",
    a: "Yes, at any hospital in Thailand. Where there's no direct billing, you pay first and claim back. For direct billing (cashless treatment), our team will help you find the nearest network hospital that offers it for your policy — Allianz Ayudhya's network has 343 hospitals across Thailand, and the rules differ from hospital to hospital. The hospital pages on this site show each one's claim status.",
  },
  {
    q: "How does the claims process work?",
    a: "At hospitals that offer direct billing (fax claim) for your policy, Allianz pays the hospital directly once it approves the claim. You still pay anything your plan doesn't cover, such as a deductible or co-payment, and some hospitals only offer pay first and claim back. Before a planned admission, we check with the hospital's insurance desk for you. If reimbursement is needed, our team helps you gather documents and submit correctly. Most claims are settled within 3–7 days. If Allianz asks to recheck your medical history, which happens when it suspects a condition that may have started before the policy, the review can take around 90 days.",
  },
  {
    q: "Are pre-existing conditions covered?",
    a: "Coverage depends on the plan and your medical history. I'll walk you through the medical disclosure process and find plans with the best terms for your situation — honestly.",
  },
  {
    q: "What's the difference between IPD and OPD coverage?",
    a: "IPD (In-patient department) covers hospitalisation. OPD (Out-patient department) covers doctor visits and outpatient treatment. I'll explain which combination makes sense for your lifestyle.",
  },
  {
    q: "How much does expat health insurance cost in Thailand?",
    a: `It depends on the plan, your age and your health. On Allianz Ayudhya's current rates, a healthy 35-year-old man pays about ${thb(allIn("mdc8"))} a year all-in for Double Care ฿8M and about ${thb(allIn("fc100"))} for First Class Ultra ฿100M, and prices rise with age. The calculator at the top of this page gives your own figure.`,
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="py-10 md:py-16 relative scroll-mt-20">
      <div className="max-w-3xl lg:max-w-[75rem] mx-auto px-4 sm:px-6 lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-16 lg:items-start">
        <header className="text-center lg:text-left mb-7 md:mb-10 lg:mb-0">
          <h2 className="text-3xl md:text-4xl font-black" style={{ color: "var(--navy-950)", letterSpacing: "-0.025em" }}>
            Common questions
          </h2>
          <p className="hidden lg:block text-lg mt-1.5" style={{ color: "var(--ink-600)" }}>Yours isn&apos;t here? Ask us, in English.</p>
          <WhatsAppLink source="faq" href={`https://wa.me/66611965363?text=${encodeURIComponent("Hi! I have a question about health insurance in Thailand.")}`} className="hidden lg:inline-flex items-center gap-2 min-h-12 px-6 mt-6 rounded-full text-base font-semibold text-white" style={{ background: "#15803D" }}>
            <MessageCircle size={18} aria-hidden /> Ask a question
          </WhatsAppLink>
        </header>

        <div className="flex flex-col gap-3">
          {faqs.map(({ q, a }, i) => (
            <div
              key={i}
              className="rounded-[22px] overflow-hidden transition-all duration-200"
              style={{
                background: "var(--glass-bg)",
                backdropFilter: "var(--blur-md)",
                WebkitBackdropFilter: "var(--blur-md)",
                border: `1px solid ${open === i ? "var(--sky-200)" : "var(--glass-border)"}`,
                boxShadow: open === i ? "var(--glass-shadow-lg)" : "var(--glass-shadow)",
              }}
            >
              <button
                className="w-full text-left px-6 py-5 flex items-center justify-between font-semibold text-navy-900 cursor-pointer"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                style={{ background: "transparent", border: "none" }}
              >
                <span className="flex items-start gap-3 pr-4">
                  <span
                    className="text-xs font-medium flex-shrink-0 mt-0.5 pt-0.5"
                    style={{ fontFamily: "var(--font-geist-mono)", color: "var(--sky-500)", minWidth: 24 }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm lg:text-base leading-snug">{q}</span>
                </span>
                <ChevronDown
                  size={18}
                  className={`flex-shrink-0 transition-transform duration-200 ${open === i ? "rotate-180" : ""}`}
                  style={{ color: "var(--sky-500)" }}
                />
              </button>
              {/* Always in the HTML, so search engines can read the answer too. */}
              <div
                hidden={open !== i}
                className="px-6 pb-5 text-sm lg:text-base leading-relaxed"
                style={{
                  color: "var(--ink-600)",
                  borderTop: "1px solid var(--glass-border)",
                  paddingTop: 16,
                  marginLeft: 24,
                }}
              >
                {a}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
