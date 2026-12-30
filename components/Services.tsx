import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { hospitals, NETWORK_LIST_DATE_LABEL } from "@/lib/hospitals-data"
import { annualPremium, mainContract, thb } from "@/lib/quickRates"
import { credentials } from "@/lib/credentials"

// Facts only: counts come from the hospital data, the price from the rate engine.
const NETWORK = hospitals.length
const DIRECT_IPD = hospitals.filter((h) => h.claims.individual?.ipd === "cashless").length
const SAMPLE_PRICE = (annualPremium("mdc15", 35, "m") ?? 0) + (mainContract(35, "m")?.premium ?? 0)

const glassTile: React.CSSProperties = {
  background: "var(--glass-bg)",
  backdropFilter: "var(--blur-md)",
  WebkitBackdropFilter: "var(--blur-md)",
  border: "1px solid var(--glass-border)",
  boxShadow: "var(--glass-shadow)",
}

const darkTile: React.CSSProperties = {
  background: "linear-gradient(135deg, var(--navy-800), var(--navy-950))",
  border: "1px solid rgba(255,255,255,0.08)",
}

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

export default function Services() {
  return (
    <section id="services" className="py-20 relative overflow-hidden">
      <div
        className="absolute pointer-events-none"
        aria-hidden="true"
        style={{
          width: 500, height: 500, top: "10%", right: -100, borderRadius: "999px",
          background: "radial-gradient(circle, rgba(0,164,228,0.18), transparent 70%)",
          filter: "blur(80px)", opacity: 0.6,
        }}
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6">
        <header className="text-center mb-14">
          <span className="eyebrow" style={{ color: "var(--sky-600)" }}>/ Why covercare</span>
          <h2 className="text-3xl md:text-4xl font-black mt-3 mb-4" style={{ color: "var(--navy-950)", letterSpacing: "-0.025em" }}>
            The whole journey, <span className="gradient-text">in one tab.</span>
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: "var(--ink-600)" }}>
            Compare, quote, apply, claim — with one advisor the whole way.
          </p>
        </header>

        {/* Bento grid — desktop only */}
        <div className="hidden lg:grid gap-4" style={{ gridTemplateColumns: "1fr 1fr 1fr", gridAutoRows: "auto" }}>
          <div className="rounded-3xl p-7 flex flex-col gap-4 row-span-2" style={darkTile}>
            <span className="eyebrow" style={{ color: "var(--navy-300)" }}>01 / Real prices</span>
            <h3 className="text-2xl font-black leading-tight" style={{ color: "#fff", letterSpacing: "-0.025em" }}>
              Know the cost before you talk to anyone.
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: "var(--navy-300)" }}>
              Every price on this site is worked out from Allianz Ayudhya&apos;s current rates, including the small main contract each plan needs.
            </p>
            <div className="rounded-2xl p-4 mt-auto flex flex-col gap-2" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <span className="eyebrow" style={{ color: "var(--navy-300)", fontSize: 10 }}>DOUBLE CARE ฿15M · AGE 35 · MALE</span>
              <span className="text-3xl font-black" style={{ fontFamily: "var(--font-jakarta)", color: "var(--sky-300)" }}>{thb(SAMPLE_PRICE)}<span className="text-sm font-semibold" style={{ color: "var(--navy-300)" }}> a year, all-in</span></span>
              <Link href="/plans" className="self-start flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold mt-1" style={{ background: "var(--sky-500)", color: "#fff" }}>
                See every plan <ArrowRight size={12} />
              </Link>
            </div>
          </div>

          <div className="rounded-3xl p-6 flex flex-col gap-1" style={glassTile}>
            <span className="eyebrow" style={{ color: "var(--ink-500)" }}>02 / Real humans</span>
            <h3 className="font-bold text-navy-900 text-xl mt-2">A licensed advisor, not a call centre.</h3>
            <p className="text-sm" style={{ color: "var(--ink-600)" }}>Chat on WhatsApp or LINE in English. OIC licence no. {credentials.lifeAgentLicence}.</p>
          </div>

          <div className="rounded-3xl p-6 flex flex-col gap-1" style={glassTile}>
            <span className="eyebrow" style={{ color: "var(--ink-500)" }}>03 / Hospital network</span>
            <div className="text-5xl font-black mt-2" style={{ fontFamily: "var(--font-jakarta)", color: "var(--navy-700)", letterSpacing: "-0.04em" }}>{NETWORK}</div>
            <h3 className="font-bold text-navy-900">Network hospitals</h3>
            <p className="text-sm" style={{ color: "var(--ink-600)" }}>{DIRECT_IPD} bill Allianz Ayudhya directly for in-patient stays on personal plans. <Link href="/hospitals" className="underline">Check yours</Link></p>
          </div>

          <div className="rounded-3xl p-6 col-span-2" style={glassTile}>
            <span className="eyebrow" style={{ color: "var(--ink-500)" }}>04 / How it goes</span>
            <h3 className="font-bold text-navy-900 text-lg mt-2 mb-4">From first question to first claim.</h3>
            <ul className="grid sm:grid-cols-2 gap-3">
              {STEPS.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5" style={{ background: "var(--sky-500)", color: "#fff" }}>{i + 1}</span>
                  <span className="text-sm" style={{ color: "var(--ink-700)" }}>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl p-6 flex flex-col gap-2" style={darkTile}>
            <span className="eyebrow" style={{ color: "var(--navy-300)" }}>05 / Claims</span>
            <div className="text-4xl font-black mt-1" style={{ fontFamily: "var(--font-jakarta)", color: "var(--sky-300)", letterSpacing: "-0.04em" }}>
              3–7<span className="text-xl font-bold ml-1" style={{ color: "var(--navy-300)" }}>days</span>
            </div>
            <h3 className="font-bold text-lg" style={{ color: "#fff" }}>Most claims are paid within a week.</h3>
            <p className="text-sm" style={{ color: "var(--navy-300)" }}>
              If the company rechecks your medical history, it can take about 90 days. We help you prepare and send the documents.
            </p>
          </div>

          <div className="rounded-3xl p-6 flex flex-col gap-3 col-span-2" style={glassTile}>
            <span className="eyebrow" style={{ color: "var(--ink-500)" }}>06 / Backed by Allianz Ayudhya</span>
            <h3 className="font-bold text-navy-900 text-lg">The plan you trust. The advisor you need.</h3>
            <p className="text-sm leading-relaxed" style={{ color: "var(--ink-600)" }}>
              Licensed Allianz Ayudhya Life Insurance advisor and MDRT member. Honest recommendations, including when a plan isn&apos;t right for you.
            </p>
            <div className="flex items-center gap-3 mt-auto pt-2">
              <span className="px-4 py-2 rounded-xl text-sm font-bold" style={{ background: "linear-gradient(135deg, var(--navy-700), var(--navy-900))", color: "#fff", fontFamily: "var(--font-jakarta)" }}>Allianz Ayudhya</span>
              <span className="eyebrow" style={{ color: "var(--ink-500)" }}>Licensed advisor</span>
            </div>
          </div>
        </div>

        {/* Mobile / tablet card grid */}
        <div className="lg:hidden grid sm:grid-cols-2 gap-5">
          {CARDS.map((item) => (
            <div key={item.n} className="rounded-2xl p-5 flex items-start gap-4" style={glassTile}>
              <span className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0" style={{ background: "var(--sky-100)", color: "var(--sky-700)" }}>{item.n}</span>
              <div>
                <h4 className="font-bold text-navy-900 mb-1 text-sm">{item.title}</h4>
                <p className="text-xs leading-relaxed" style={{ color: "var(--ink-600)" }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
