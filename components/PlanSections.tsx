// Sections of a plan page that answer a visitor's questions in order: what do I get, what
// would I pay, is it for me, how does it compare, will my hospital take it, how do claims
// work, what to know before applying. Facts come from lib/planFacts.ts (brochure-based).
import Link from "next/link"
import { Check, X, MessageCircle, Hospital, Receipt, Clock, Smartphone, HeartPulse, FileText, ShieldCheck, CalendarClock } from "lucide-react"
import type { PlanContent } from "@/lib/planContent"
import { PLAN_STATS, PLAN_FIT, COMPARE, CLAIM_STEPS } from "@/lib/planFacts"
import PlanQuoteStarter from "@/components/PlanQuoteStarter"
import CoverageChecker from "@/components/CoverageChecker"
import WhatsAppLink from "@/components/WhatsAppLink"
import LineLink from "@/components/LineLink"

const wa = (t: string) => `https://wa.me/66611965363?text=${encodeURIComponent(t)}`
const wrap = "max-w-[1100px] mx-auto px-4 sm:px-6"
const card: React.CSSProperties = { background: "#fff", border: "1px solid var(--ink-200)" }

function H2({ children, id }: { children: React.ReactNode; id?: string }) {
  return <h2 id={id} className="font-black mb-2" style={{ color: "var(--navy-950)", fontSize: "clamp(1.5rem,3.5vw,2.1rem)", letterSpacing: "-0.03em", lineHeight: 1.1 }}>{children}</h2>
}

export function PlanAtAGlance({ p }: { p: PlanContent }) {
  const stats = PLAN_STATS[p.slug] ?? []
  const fit = PLAN_FIT[p.slug]
  return (
    <>
      <section className="py-10" style={{ background: "#fff" }}>
        <div className={wrap}>
          <p className="eyebrow mb-4" style={{ color: "var(--sky-700)" }}>At a glance</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {stats.map((s) => (
              <div key={s.small} className="rounded-2xl p-4 md:p-5" style={{ background: "var(--sky-50)", border: "1px solid var(--sky-100)" }}>
                <p className="font-black" style={{ color: "var(--navy-900)", fontSize: "clamp(1.6rem,4.5vw,2.4rem)", letterSpacing: "-0.03em", lineHeight: 1 }}>{s.big}</p>
                <p className="text-sm mt-2" style={{ color: "var(--ink-700)" }}>{s.small}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 scroll-mt-24" id="price" style={{ background: "var(--ink-50)" }}>
        <div className={`${wrap} grid md:grid-cols-[1.2fr_1fr] gap-8 items-center`}>
          <div>
            <H2>What you&apos;d pay</H2>
            <p className="text-sm mb-5" style={{ color: "var(--ink-700)" }}>Pick your age and sex. The price is worked out from Allianz Ayudhya&apos;s current rates, and the WhatsApp button sends it to us with your details.</p>
            <PlanQuoteStarter planId={p.engineId} source="plan_detail_top" />
          </div>
          <div className="rounded-3xl p-6" style={card}>
            <p className="font-bold mb-3" style={{ color: "var(--navy-950)" }}>Want the exact figure?</p>
            <p className="text-sm mb-4" style={{ color: "var(--ink-700)" }}>Send us your age and any health conditions. We&apos;ll come back with the real premium and anything the company may exclude.</p>
            <div className="flex flex-wrap gap-2">
              <WhatsAppLink source="plan_detail_price" href={wa(`Hi! I'd like an exact price for ${p.name}.`)} className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white" style={{ background: "linear-gradient(160deg,#2EDF74,#25D366)" }}><MessageCircle size={15} /> WhatsApp</WhatsAppLink>
              <LineLink source="plan_detail_price" href="https://line.me/ti/p/~@covercareTH" className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white" style={{ background: "#06C755" }}>LINE</LineLink>
            </div>
          </div>
        </div>
      </section>

      {fit && (
        <section className="py-10" style={{ background: "#fff" }}>
          <div className={wrap}>
            <H2>Is it right for you?</H2>
            <p className="text-base mb-5" style={{ color: "var(--ink-700)" }}>{p.bestFor}</p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-3xl p-6" style={card}>
                <p className="font-bold mb-3 flex items-center gap-2" style={{ color: "var(--navy-950)" }}><Check size={18} style={{ color: "#16a34a" }} /> A good fit if</p>
                <ul className="space-y-2 text-sm" style={{ color: "var(--ink-700)" }}>{fit.yes.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
              <div className="rounded-3xl p-6" style={card}>
                <p className="font-bold mb-3 flex items-center gap-2" style={{ color: "var(--navy-950)" }}><X size={18} style={{ color: "#dc2626" }} /> Look at another plan if</p>
                <ul className="space-y-2 text-sm" style={{ color: "var(--ink-700)" }}>{fit.no.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  )
}

export function PlanCompare({ slug }: { slug: string }) {
  return (
    <section className="py-10" style={{ background: "var(--ink-50)" }}>
      <div className={wrap}>
        <H2>Side by side</H2>
        <p className="text-sm mb-5" style={{ color: "var(--ink-700)" }}>The four plans we recommend most, from each plan&apos;s Allianz Ayudhya brochure. Swipe the table sideways on a phone.</p>
        <CompareTable slug={slug} />
      </div>
    </section>
  )
}

export function CompareTable({ slug }: { slug: string }) {
  const col = COMPARE.cols.findIndex((c) => c.slug === slug)
  return (
    <div className="overflow-x-auto rounded-3xl" style={card}>
      <table className="w-full text-sm" style={{ minWidth: 640 }}>
        <thead>
          <tr>
            <th className="text-left px-4 py-3" />
            {COMPARE.cols.map((c, i) => (
              <th key={c.slug} className="text-left px-4 py-3 font-bold" style={{ color: i === col ? "#fff" : "var(--navy-950)", background: i === col ? "var(--navy-800)" : undefined }}>
                {i === col ? c.name : <Link href={`/plans/${c.slug}`} className="hover:underline">{c.name}</Link>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {COMPARE.rows.map((row) => (
            <tr key={row.label} style={{ borderTop: "1px solid var(--ink-200)" }}>
              <td className="px-4 py-3 font-semibold" style={{ color: "var(--navy-950)" }}>{row.label}</td>
              {row.v.map((v, i) => (
                <td key={i} className="px-4 py-3" style={{ color: v === false ? "var(--ink-500)" : "var(--ink-700)", background: i === col ? "var(--sky-50)" : undefined, fontWeight: i === col ? 600 : 400 }}>
                  {v === false ? "Not offered" : v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const STEP_ICONS = [Hospital, Receipt, Clock]

export function PlanHospitalAndClaims() {
  return (
    <>
      <section className="py-10" style={{ background: "#fff" }}>
        <div className={wrap}>
          <H2>Will my hospital take it?</H2>
          <p className="text-sm mb-5" style={{ color: "var(--ink-700)" }}>Type your hospital to see whether it bills Allianz Ayudhya directly, as listed on the company&apos;s hospital search. Where it doesn&apos;t, you can still pay and claim back.</p>
          <div className="rounded-3xl overflow-hidden">
            <CoverageChecker />
          </div>
        </div>
      </section>

      <section className="py-10" style={{ background: "var(--ink-50)" }}>
        <div className={wrap}>
          <H2>How a claim works</H2>
          <div className="grid md:grid-cols-3 gap-4 mt-5">
            {CLAIM_STEPS.map((s, i) => {
              const Icon = STEP_ICONS[i]
              return (
                <div key={s.title} className="rounded-3xl p-6" style={card}>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm" style={{ background: "var(--navy-800)", color: "#fff" }}>{i + 1}</span>
                    <Icon size={18} style={{ color: "var(--sky-700)" }} />
                  </div>
                  <p className="font-bold mb-1" style={{ color: "var(--navy-950)" }}>{s.title}</p>
                  <p className="text-sm" style={{ color: "var(--ink-700)" }}>{s.body}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}

export function BeforeYouApply({ p }: { p: PlanContent }) {
  const isFc = p.slug.startsWith("first-class")
  const items = [
    { icon: Smartphone, text: "You need to be in Thailand, with a valid visa or work permit and a Thai phone number, when the policy is issued." },
    { icon: CalendarClock, text: p.slug === "my-double-care-8m" ? "New applicants can join at age 11 to 70. Children from 1 month 1 day to 10 years can join this tier only, with the ฿30,000 deductible." : "New applicants can join at age 11 to 70." },
    { icon: HeartPulse, text: "Allianz Ayudhya decides on your application from your health questions. Declare every condition: an undeclared one can get a claim refused." },
    { icon: FileText, text: "The plan sits on a small whole-life main contract (My Whole Life A99/20). It's in every price on this page." },
    ...(isFc ? [{ icon: Clock, text: "Illness is covered from 30 days after the plan starts. Some benefits wait longer, such as 12 months for check-ups (on ฿80M, only with the as-charged OPD add-on)." }] : []),
  ]
  return (
    <section className="py-10" style={{ background: "#fff" }} id="before-you-apply">
      <div className={wrap}>
        <H2>Good to know before you apply</H2>
        <ul className="mt-5 grid md:grid-cols-2 gap-4">
          {items.map((b) => (
            <li key={b.text} className="flex gap-3 text-sm" style={{ color: "var(--ink-700)" }}>
              <b.icon size={20} className="shrink-0 mt-0.5" style={{ color: "var(--sky-700)" }} />
              <span>{b.text}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 rounded-3xl p-6 flex flex-col md:flex-row md:items-center gap-4 justify-between" style={{ background: "var(--navy-900)" }}>
          <div className="flex items-center gap-3">
            <ShieldCheck size={22} style={{ color: "#fff" }} />
            <p className="font-bold" style={{ color: "#fff" }}>Not sure you qualify? Ask us before you apply.</p>
          </div>
          <WhatsAppLink source="plan_detail_eligibility" href={wa(`Hi! Could you check if I can apply for ${p.name}?`)} className="self-start md:self-auto flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold" style={{ background: "#fff", color: "var(--navy-900)" }}><MessageCircle size={16} /> Check if I can apply</WhatsAppLink>
        </div>
      </div>
    </section>
  )
}
