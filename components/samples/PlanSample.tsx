// Sample only (proposal for Tonkla, Dec 2026): a plan page that answers a visitor's questions
// in order: what do I get, what would I pay, is it for me, how does it compare, will my
// hospital take it, how do claims work. Two looks of the same content: "a" light, "b" bold navy.
import Link from "next/link"
import { ArrowLeft, Check, X, MessageCircle, FileDown, Hospital, Receipt, Clock, ShieldCheck, Smartphone, HeartPulse, FileText } from "lucide-react"
import { planBySlug, PLAN_IMAGE_SHADE } from "@/lib/planContent"
import WhatsAppLink from "@/components/WhatsAppLink"
import LineLink from "@/components/LineLink"
import CoverageChecker from "@/components/CoverageChecker"
import PriceAtAge from "@/components/samples/PriceAtAge"

const wa = (t: string) => `https://wa.me/66611965363?text=${encodeURIComponent(t)}`

// Every value below comes from the Allianz Ayudhya brochures (Double Care: checked 23 Dec 2026;
// First Class Ultra: English edition, Version Oct 2026).
const COMPARE = {
  cols: [
    { slug: "my-double-care-8m", name: "Double Care ฿8M" },
    { slug: "my-double-care-15m", name: "Double Care ฿15M" },
    { slug: "first-class-ultra-80m", name: "First Class Ultra ฿80M" },
    { slug: "first-class-ultra-100m", name: "First Class Ultra ฿100M" },
  ],
  rows: [
    { label: "Yearly limit", v: ["฿8M", "฿15M", "฿80M", "฿100M"] },
    { label: "After 1 of 10 covered critical illnesses", v: ["Doubles to ฿16M", "Doubles to ฿30M", "Stays ฿80M", "Stays ฿100M"] },
    { label: "Room & board", v: ["฿3,000 a day", "฿6,000 a day", "฿10,000 a day", "฿15,000 a day"] },
    { label: "Out-patient (OPD)", v: ["Add-on", "Add-on", "Add-on", "Included, up to 30 visits a year"] },
    { label: "Dental", v: [false, false, "Add-on, ฿50,000 a year", "฿100,000 a year (80% paid)"] },
    { label: "Deductible option", v: ["฿30,000 a year", false, false, false] },
    { label: "Keeps renewing to", v: ["Age 89", "Age 89", "Age 98", "Age 98"] },
  ] as { label: string; v: (string | false)[] }[],
}

const STEPS = [
  { icon: Hospital, title: "At a direct-billing hospital", body: "Show your policy details at admission. The hospital bills Allianz Ayudhya for covered care, so you settle only what the plan doesn't cover." },
  { icon: Receipt, title: "Anywhere else", body: "You pay the hospital, then send us the receipts and documents within 30 days. We help you put the claim together." },
  { icon: Clock, title: "When the money comes", body: "Most claims are paid in 3 to 7 days. If the company rechecks your medical history for an earlier condition, it can take about 90 days." },
]

const BEFORE = [
  { icon: Smartphone, text: "You need to be in Thailand, with a valid visa or work permit and a Thai phone number, when the policy is issued." },
  { icon: HeartPulse, text: "Allianz Ayudhya decides on your application from your health questions, so apply while you're well." },
  { icon: FileText, text: "The plan sits on a small whole-life main contract (My Whole Life A99/20). It's in every price on this page." },
]

function H2({ dark, children }: { dark: boolean; children: React.ReactNode }) {
  return (
    <h2 className="font-black mb-2" style={{ color: dark ? "#fff" : "var(--navy-950)", fontSize: dark ? "clamp(1.8rem,4.5vw,2.8rem)" : "clamp(1.5rem,3.5vw,2.1rem)", letterSpacing: "-0.03em", lineHeight: 1.1 }}>{children}</h2>
  )
}

export default function PlanSample({ slug, variant }: { slug: string; variant: "a" | "b" }) {
  const p = planBySlug(slug)!
  const dark = variant === "b"
  const col = COMPARE.cols.findIndex((c) => c.slug === slug)
  const r = (label: string) => COMPARE.rows.find((x) => x.label === label)!.v[col] as string

  const stats = [
    { big: r("Yearly limit"), small: "a year, at any hospital in Thailand" },
    { big: r("After 1 of 10 covered critical illnesses").replace("Doubles to ", "→ "), small: "after a first covered critical illness, for that year and the next 4" },
    { big: r("Room & board").replace(" a day", ""), small: "a day for your room" },
    { big: "11–70", small: "age to join, then renew each year to 89" },
  ]

  const T = dark
    ? { page: "var(--navy-950)", band: "var(--navy-900)", card: "rgba(255,255,255,0.06)", cardBorder: "1px solid rgba(255,255,255,0.12)", h: "#fff", body: "var(--navy-200)", accent: "var(--sky-400)", mute: "var(--navy-300)" }
    : { page: "#fff", band: "var(--ink-50)", card: "#fff", cardBorder: "1px solid var(--ink-200)", h: "var(--navy-950)", body: "var(--ink-700)", accent: "var(--sky-700)", mute: "var(--ink-500)" }

  return (
    <div style={{ background: T.page }}>
      {/* Hero, as fixed in the overflow fix */}
      <section className="relative pt-28" style={{ background: dark ? "var(--navy-950)" : undefined }}>
        <div className="relative" style={{ width: "100%", aspectRatio: "21 / 8", minHeight: 320, backgroundImage: `${PLAN_IMAGE_SHADE}, ${p.accent}, url(${p.image})`, backgroundSize: "cover", backgroundPosition: "right center" }}>
          <div className="absolute inset-0">
            <div className="max-w-[1100px] mx-auto px-4 sm:px-6 h-full flex flex-col justify-end pb-10">
              <Link href="/plans" className="inline-flex items-center gap-1.5 text-sm mb-4 self-start" style={{ color: "rgba(255,255,255,0.85)" }}><ArrowLeft size={15} /> All plans</Link>
              <span className="self-start text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3" style={{ background: "rgba(255,255,255,0.92)", color: "var(--navy-800)" }}>{p.tagline}</span>
              <h1 className="text-3xl md:text-5xl font-black max-w-3xl" style={{ color: "#fff", letterSpacing: "-0.03em", lineHeight: 1.05 }}>{p.name}</h1>
              <p className="text-base md:text-lg mt-3 max-w-2xl" style={{ color: "rgba(255,255,255,0.9)" }}>{p.positioning}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 1. At a glance */}
      <section className={dark ? "py-14" : "py-10"} style={{ background: dark ? "var(--navy-900)" : "#fff" }}>
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
          <p className="eyebrow mb-4" style={{ color: T.accent }}>At a glance</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {stats.map((s) => (
              <div key={s.small} className="rounded-2xl p-4 md:p-5" style={{ background: dark ? "transparent" : "var(--sky-50)", border: dark ? "none" : "1px solid var(--sky-100)", borderLeft: dark ? "3px solid var(--sky-400)" : undefined }}>
                <p className="font-black" style={{ color: dark ? "#fff" : "var(--navy-900)", fontSize: dark ? "clamp(2rem,6vw,3.4rem)" : "clamp(1.6rem,4.5vw,2.4rem)", letterSpacing: "-0.03em", lineHeight: 1 }}>{s.big}</p>
                <p className="text-sm mt-2" style={{ color: T.body }}>{s.small}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. What would I pay */}
      <section className="py-10" style={{ background: T.band }}>
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 grid md:grid-cols-[1.2fr_1fr] gap-8 items-center">
          <div>
            <H2 dark={dark}>What you&apos;d pay</H2>
            <p className="text-sm mb-5" style={{ color: T.body }}>Pick your age. The price is worked out from Allianz Ayudhya&apos;s current rates.</p>
            <PriceAtAge engineId={p.engineId} dark={dark} />
          </div>
          <div className="rounded-3xl p-6" style={{ background: T.card, border: T.cardBorder }}>
            <p className="font-bold mb-3" style={{ color: T.h }}>Want the exact figure?</p>
            <p className="text-sm mb-4" style={{ color: T.body }}>Send us your age and any health conditions. We&apos;ll come back with the real premium and anything the company may exclude.</p>
            <div className="flex flex-wrap gap-2">
              <WhatsAppLink source="sample_price" href={wa(`Hi! I'd like an exact price for ${p.name}.`)} className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white" style={{ background: "linear-gradient(160deg,#2EDF74,#25D366)" }}><MessageCircle size={15} /> WhatsApp</WhatsAppLink>
              <LineLink source="sample_price" href="https://line.me/ti/p/~@covercareTH" className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white" style={{ background: "#06C755" }}>LINE</LineLink>
              <a href={p.brochure} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold" style={{ color: dark ? "#fff" : "var(--navy-700)", background: dark ? "rgba(255,255,255,0.1)" : "var(--ink-100)" }}><FileDown size={15} /> Brochure</a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Is it for me */}
      <section className="py-10" style={{ background: dark ? "var(--navy-950)" : "#fff" }}>
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
          <H2 dark={dark}>Is it right for you?</H2>
          <div className="grid md:grid-cols-2 gap-4 mt-5">
            <div className="rounded-3xl p-6" style={{ background: T.card, border: T.cardBorder }}>
              <p className="font-bold mb-3 flex items-center gap-2" style={{ color: T.h }}><Check size={18} style={{ color: "#16a34a" }} /> A good fit if</p>
              <ul className="space-y-2 text-sm" style={{ color: T.body }}>
                <li>You plan to live in Thailand for years and want room to grow.</li>
                <li>You want a bigger limit than ฿8M without paying for First Class Ultra.</li>
                <li>A serious illness worries you: the limit doubles when you&apos;d need it most.</li>
              </ul>
            </div>
            <div className="rounded-3xl p-6" style={{ background: T.card, border: T.cardBorder }}>
              <p className="font-bold mb-3 flex items-center gap-2" style={{ color: T.h }}><X size={18} style={{ color: "#dc2626" }} /> Look at another plan if</p>
              <ul className="space-y-2 text-sm" style={{ color: T.body }}>
                <li>You see a doctor often and want out-patient visits included (here it&apos;s an add-on).</li>
                <li>You want dental cover (not in Double Care).</li>
                <li>Price matters most: the ฿8M tier has a ฿30,000 deductible version.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Compare */}
      <section className="py-10" style={{ background: T.band }}>
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
          <H2 dark={dark}>Side by side</H2>
          <p className="text-sm mb-5" style={{ color: T.body }}>The four plans we recommend most, from each plan&apos;s Allianz Ayudhya brochure.</p>
          <div className="overflow-x-auto rounded-3xl" style={{ border: T.cardBorder, background: T.card }}>
            <table className="w-full text-sm" style={{ minWidth: 640 }}>
              <thead>
                <tr>
                  <th className="text-left px-4 py-3" style={{ color: T.mute }}></th>
                  {COMPARE.cols.map((c, i) => (
                    <th key={c.slug} className="text-left px-4 py-3 font-bold" style={{ color: i === col ? "#fff" : T.h, background: i === col ? "var(--navy-800)" : undefined }}>
                      {i === col ? c.name : <Link href={`/plans/${c.slug}`} className="underline-offset-2 hover:underline">{c.name}</Link>}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARE.rows.map((row) => (
                  <tr key={row.label} style={{ borderTop: T.cardBorder }}>
                    <td className="px-4 py-3 font-semibold" style={{ color: T.h }}>{row.label}</td>
                    {row.v.map((v, i) => (
                      <td key={i} className="px-4 py-3" style={{ color: v === false ? T.mute : T.body, background: i === col ? (dark ? "rgba(0,164,228,0.12)" : "var(--sky-50)") : undefined, fontWeight: i === col ? 600 : 400 }}>
                        {v === false ? "Not offered" : v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. Hospital check (reuses the existing hospital checker) */}
      <section className="py-10" style={{ background: dark ? "var(--navy-950)" : "#fff" }}>
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
          <H2 dark={dark}>Will my hospital take it?</H2>
          <p className="text-sm mb-5" style={{ color: T.body }}>Type your hospital. You&apos;ll see whether it bills Allianz Ayudhya directly, as listed on the company&apos;s hospital search.</p>
          <div className="rounded-3xl overflow-hidden" style={{ background: "#fff" }}>
            <CoverageChecker />
          </div>
        </div>
      </section>

      {/* 6. Claims */}
      <section className="py-10" style={{ background: T.band }}>
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
          <H2 dark={dark}>How a claim works</H2>
          <div className="grid md:grid-cols-3 gap-4 mt-5">
            {STEPS.map((s, i) => (
              <div key={s.title} className="rounded-3xl p-6" style={{ background: T.card, border: T.cardBorder }}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm" style={{ background: dark ? "var(--sky-400)" : "var(--navy-800)", color: dark ? "var(--navy-950)" : "#fff" }}>{i + 1}</span>
                  <s.icon size={18} style={{ color: T.accent }} />
                </div>
                <p className="font-bold mb-1" style={{ color: T.h }}>{s.title}</p>
                <p className="text-sm" style={{ color: T.body }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Before you apply */}
      <section className="py-10" style={{ background: dark ? "var(--navy-950)" : "#fff" }}>
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
          <H2 dark={dark}>Good to know before you apply</H2>
          <ul className="mt-5 grid md:grid-cols-3 gap-4">
            {BEFORE.map((b) => (
              <li key={b.text} className="flex gap-3 text-sm" style={{ color: T.body }}>
                <b.icon size={20} className="shrink-0 mt-0.5" style={{ color: T.accent }} />
                <span>{b.text}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-3xl p-6 flex flex-col md:flex-row md:items-center gap-4 justify-between" style={{ background: dark ? "var(--sky-500)" : "var(--navy-900)" }}>
            <div className="flex items-center gap-3">
              <ShieldCheck size={22} style={{ color: "#fff" }} />
              <p className="font-bold" style={{ color: "#fff" }}>Not sure you qualify? Ask us before you apply.</p>
            </div>
            <WhatsAppLink source="sample_bottom" href={wa(`Hi! Could you check if I can apply for ${p.name}?`)} className="self-start md:self-auto flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold" style={{ background: "#fff", color: "var(--navy-900)" }}><MessageCircle size={16} /> Check if I can apply</WhatsAppLink>
          </div>
        </div>
      </section>
    </div>
  )
}
