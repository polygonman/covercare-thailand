import { FileCheck2, ListChecks, MessageCircle } from "lucide-react"
import { Heading, WRAP } from "./visual/bits"

const steps = [
  { icon: MessageCircle, title: "Tell us about you", desc: "Age, visa and budget" },
  { icon: ListChecks, title: "Compare plans", desc: "Real prices, plain English" },
  { icon: FileCheck2, title: "Apply", desc: "Allianz Ayudhya reviews your health answers" },
]

export default function HowItWorks() {
  return (
    <section className="py-10 md:py-16 relative">
      <div className={WRAP}>
        <Heading sub="Then we stay with you for hospital visits and claims.">Three steps to get covered</Heading>
        <ol className="grid grid-cols-3 relative mt-7 max-w-3xl md:mx-auto">
          <span aria-hidden className="absolute top-7 h-0.5" style={{ left: "16.6%", right: "16.6%", background: "var(--sky-300)" }} />
          {steps.map((s, i) => (
            <li key={s.title} className="relative flex flex-col items-center text-center px-1">
              <span className="w-14 h-14 rounded-full flex items-center justify-center" style={{ background: "var(--navy-700)", color: "#fff", boxShadow: "0 0 0 5px var(--navy-50)" }}>
                <s.icon size={24} strokeWidth={1.75} aria-hidden />
              </span>
              <h3 className="font-bold text-[15px] md:text-lg leading-snug mt-3" style={{ color: "var(--navy-950)" }}>{i + 1}. {s.title}</h3>
              <p className="text-[13px] md:text-sm leading-snug mt-1" style={{ color: "var(--ink-600)" }}>{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
