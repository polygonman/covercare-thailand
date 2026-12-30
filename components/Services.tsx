import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { hospitals, NETWORK_LIST_DATE_LABEL } from "@/lib/hospitals-data"
import { annualPremium, mainContract, thb } from "@/lib/quickRates"
import { credentials } from "@/lib/credentials"

// Facts only: counts come from the hospital data, the price from the rate engine.
const NETWORK = hospitals.length
const DIRECT_IPD = hospitals.filter((h) => h.claims.individual?.ipd === "cashless").length
const SAMPLE_PRICE = (annualPremium("mdc15", 35, "m") ?? 0) + (mainContract(35, "m")?.premium ?? 0)

const STEPS = [
  "Tell us about you and your visa",
  "Compare plans with real all-in prices",
  "Apply: Allianz Ayudhya reviews your health answers",
  "Use direct billing at network hospitals, or claim back elsewhere",
]

const CARDS = [
  { n: "01", title: "Real prices first", desc: `All-in yearly prices from Allianz Ayudhya's current rates, e.g. ${thb(SAMPLE_PRICE)} for Double Care ฿15M at age 35 (male).` },
  { n: "02", title: "A licensed advisor", desc: `You chat with your advisor on WhatsApp or LINE, not a call centre. OIC licence no. ${credentials.lifeAgentLicence}.` },
  { n: "03", title: `${NETWORK} network hospitals`, desc: `${DIRECT_IPD} bill Allianz Ayudhya directly for in-patient stays on personal plans (checked ${NETWORK_LIST_DATE_LABEL}).` },
  { n: "04", title: "Claims in 3–7 days", desc: "Most claims are paid within a week. If the company rechecks your medical history, it can take about 90 days." },
  { n: "05", title: "Help with every claim", desc: "We help you prepare the documents and check direct billing with the hospital before a planned stay." },
  { n: "06", title: "Visa-aware advice", desc: "Retirement visa, work permit or another long-stay visa: we explain which plans can meet your visa's insurance rule." },
]

// The price on the board: the one real figure set huge, beside a ruled list of what you get.
export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28" style={{ background: "var(--board)", color: "var(--navy-200)" }}>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <header className="mb-12 max-w-2xl">
          <h2 className="text-3xl md:text-[2.75rem] mb-3" style={{ color: "var(--on-board)" }}>Why covercare</h2>
          <p className="text-lg" style={{ color: "var(--navy-200)" }}>
            The whole journey, in one tab: compare, quote, apply, claim — with one advisor the whole way.
          </p>
        </header>

        <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-x-16 gap-y-12">
          <div className="flex flex-col gap-4">
            <p className="text-sm" style={{ color: "var(--navy-300)" }}>Double Care ฿15M, age 35, male</p>
            <p className="font-semibold leading-[0.85]" style={{ color: "var(--on-board)", fontSize: "clamp(3.25rem, 8vw, 6rem)", letterSpacing: "-0.05em" }}>
              {thb(SAMPLE_PRICE)}
            </p>
            <p className="text-lg font-medium" style={{ color: "var(--navy-200)" }}>a year, all-in</p>
            <p className="text-[15px] leading-relaxed max-w-sm" style={{ color: "var(--navy-300)" }}>
              Every price on this site is worked out from Allianz Ayudhya&apos;s current rates, including the small main contract each plan needs.
            </p>
            <Link href="/plans" className="btn-card self-start text-sm mt-2">
              See every plan <ArrowRight size={15} strokeWidth={2} aria-hidden />
            </Link>
          </div>

          <div>
            <ul>
              {CARDS.map((item) => (
                <li key={item.n} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 py-5" style={{ borderTop: "1px solid color-mix(in oklab, #fff 14%, transparent)" }}>
                  <span className="text-sm pt-1" style={{ fontFamily: "var(--font-geist-mono), ui-monospace, monospace", color: "var(--navy-300)" }}>{item.n}</span>
                  <div>
                    <h3 className="text-lg mb-1" style={{ color: "var(--on-board)" }}>{item.title}</h3>
                    <p className="text-[15px] leading-relaxed" style={{ color: "var(--navy-200)" }}>{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="pt-6" style={{ borderTop: "1px solid color-mix(in oklab, #fff 14%, transparent)" }}>
              <h3 className="text-lg mb-3" style={{ color: "var(--on-board)" }}>From first question to first claim</h3>
              <ol className="grid sm:grid-cols-2 gap-x-8 gap-y-2 text-[15px]" style={{ color: "var(--navy-200)" }}>
                {STEPS.map((step, i) => (
                  <li key={i} className="flex gap-3">
                    <span style={{ fontFamily: "var(--font-geist-mono), ui-monospace, monospace", color: "var(--navy-300)" }}>{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              <p className="text-[15px] mt-6" style={{ color: "var(--navy-300)" }}>
                Licensed Allianz Ayudhya Life Insurance advisor and MDRT member. Honest recommendations, including when a plan isn&apos;t right for you.{" "}
                <Link href="/hospitals" className="underline" style={{ color: "var(--on-board)" }}>Check your hospital</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
