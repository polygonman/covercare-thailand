import { FileCheck2, ListChecks, MessageCircle } from "lucide-react"
import WhatsAppLink from "./WhatsAppLink"
import { Heading, WRAP, waLink } from "./visual/bits"

const steps = [
  { icon: MessageCircle, title: "Tell us about you", desc: "Age, visa and budget" },
  { icon: ListChecks, title: "Compare plans", desc: "Real prices, plain English" },
  { icon: FileCheck2, title: "Apply", desc: "Allianz Ayudhya reviews your health answers" },
]

export default function HowItWorks() {
  return (
    <section className="py-10 md:py-16 relative">
      <div className={`${WRAP} md:grid md:grid-cols-[1fr_1.7fr] md:gap-10 lg:gap-16 md:items-center`}>
        <div>
          <Heading sub="Then we stay with you for hospital visits and claims.">Three steps to get covered</Heading>
          <WhatsAppLink source="how_it_works" href={waLink("Hi! I'd like to start with step 1. Could you help me choose a health plan?")} className="hidden md:inline-flex items-center gap-2 min-h-12 px-6 rounded-full text-base font-semibold text-white" style={{ background: "#15803D" }}>
            <MessageCircle size={18} aria-hidden /> Start on WhatsApp
          </WhatsAppLink>
        </div>
        <ol className="grid grid-cols-3 relative mt-7 md:mt-0">
          <span aria-hidden className="absolute top-7 h-0.5" style={{ left: "16.6%", right: "16.6%", background: "var(--sky-300)" }} />
          {steps.map((s, i) => (
            <li key={s.title} className="relative flex flex-col items-center text-center px-1">
              <span className="w-14 h-14 rounded-full flex items-center justify-center" style={{ background: "var(--navy-700)", color: "#fff", boxShadow: "0 0 0 5px var(--navy-50)" }}>
                <s.icon size={24} strokeWidth={1.75} aria-hidden />
              </span>
              <h3 className="font-bold text-[15px] md:text-lg leading-snug mt-3" style={{ color: "var(--navy-950)" }}>{i + 1}. {s.title}</h3>
              <p className="text-[13px] md:text-sm lg:text-base leading-snug mt-1" style={{ color: "var(--ink-600)" }}>{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
