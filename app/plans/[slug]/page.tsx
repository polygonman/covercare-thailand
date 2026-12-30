import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import FloatingCTA from "@/components/FloatingCTA"
import RateTable from "@/components/RateTable"
import WhatsAppLink from "@/components/WhatsAppLink"
import { PLAN_CONTENT, planBySlug, brochureEnNote } from "@/lib/planContent"
import { PLAN_STATS } from "@/lib/planFacts"
import LastChanceNotice from "@/components/LastChanceNotice"
import { Check, AlertCircle, Lightbulb, FileDown, MessageCircle, Phone, Mail, ArrowLeft, Languages } from "lucide-react"
import LineLink from "@/components/LineLink"
import { PlanAtAGlance, PlanCompare, PlanHospitalAndClaims, BeforeYouApply } from "@/components/PlanSections"

const wa = (t: string) => `https://wa.me/66611965363?text=${encodeURIComponent(t)}`

export function generateStaticParams() {
  return PLAN_CONTENT.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const p = planBySlug(slug)
  if (!p) return { title: "Plan not found" }
  return {
    title: `${p.name} — Benefits, Rates & Details`,
    description: `${p.positioning} Real all-in annual rates by age, brochure and how to plan better.`,
    alternates: { canonical: `https://www.thaicovercare.com/plans/${p.slug}` },
  }
}

export default async function PlanDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const p = planBySlug(slug)
  if (!p) notFound()
  const stats = PLAN_STATS[p.slug] ?? []

  return (
    <>
      <Navbar />
      <main>
        {/* Hero: the plan on the desk, its schedule set on a cotton sheet (brochure facts only) */}
        <section className="desk pt-24 md:pt-28 pb-12 md:pb-16">
          <div className="max-w-[1100px] mx-auto px-4 sm:px-6 grid md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] gap-x-12 gap-y-8 items-center">
            <div>
              <Link href="/plans" className="inline-flex items-center gap-1.5 text-sm mb-6 hover:underline" style={{ color: "var(--ink-600)" }}>
                <ArrowLeft size={15} aria-hidden /> All plans
              </Link>
              <p className="text-sm font-medium mb-3" style={{ color: "var(--ink-500)" }}>{p.tagline}</p>
              <h1 className="text-[2.4rem] md:text-[3.4rem] leading-[1.02] max-w-xl" style={{ color: "var(--navy-950)" }}>{p.name}</h1>
              <p className="text-base md:text-lg mt-4 max-w-xl" style={{ color: "var(--ink-600)" }}>{p.positioning}</p>
            </div>
            {stats.length > 0 && (
              <div className="stock rounded-[6px] p-5 sm:p-6">
                <div className="flex items-baseline justify-between pb-3 mb-1" style={{ borderBottom: "1px solid var(--rule-warm)" }}>
                  <span className="text-sm font-semibold" style={{ color: "var(--navy-950)" }}>At a glance</span>
                  <span className="text-[12px]" style={{ color: "var(--ink-500)" }}>From the Allianz Ayudhya brochure</span>
                </div>
                <dl>
                  {stats.map((st) => (
                    <div key={st.small} className="grid grid-cols-[minmax(0,6.5rem)_minmax(0,1fr)] gap-x-4 py-3" style={{ borderBottom: "1px solid var(--rule-warm)" }}>
                      <dt className="text-xl font-semibold" style={{ color: "var(--navy-900)", letterSpacing: "-0.03em" }}>{st.big}</dt>
                      <dd className="text-sm self-center" style={{ color: "var(--ink-700)" }}>{st.small}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>
        </section>

        {p.notice && (
          <section className="pt-6">
            <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
              <LastChanceNotice title={p.notice.title} body={p.notice.body} planName={p.name} source="plan_detail_last_chance" />
            </div>
          </section>
        )}

        {/* Quick actions */}
        <section className="py-8">
          <div className="max-w-[1100px] mx-auto px-4 sm:px-6 flex flex-wrap gap-3">
            <a href="#price" className="btn-ink text-sm">
              Get my price
            </a>
            <a href={p.brochure} target="_blank" rel="noopener noreferrer" className="btn-card text-sm">
              <FileDown size={15} /> {p.brochureEn ? "Brochure in Thai (official PDF)" : "Download brochure (PDF)"}
            </a>
            {p.brochureEn && (
              <a href={p.brochureEn} target="_blank" rel="noopener noreferrer" className="btn-card text-sm">
                <Languages size={15} /> {p.brochureEnSource === "translation" ? "Brochure in English (translation, PDF)" : "Brochure in English (Allianz Ayudhya PDF)"}
              </a>
            )}
            {p.brochureEn && <p className="basis-full text-xs" style={{ color: "var(--ink-500)" }}>{brochureEnNote(p)}</p>}
          </div>
        </section>


        <PlanAtAGlance p={p} />

        {/* Benefits / considerations / plan better */}
        <section className="py-8">
          <div className="max-w-[1100px] mx-auto px-4 sm:px-6 grid md:grid-cols-3 gap-6">
            <Col icon={<Check size={18} />} color="var(--sky-700)" bg="var(--sky-50)" title="Benefits" items={p.benefits} />
            <Col icon={<AlertCircle size={18} />} color="var(--ink-700)" bg="var(--paper-2)" title="Things to know" items={p.considerations} />
            <Col icon={<Lightbulb size={18} />} color="var(--navy-700)" bg="var(--paper-2)" title="How to plan better" items={p.planBetter} />
          </div>
        </section>

        <PlanCompare slug={p.slug} />
        <PlanHospitalAndClaims />
        <BeforeYouApply p={p} />

        {/* Rate table */}
        <section className="py-8">
          <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
            <h2 className="text-2xl md:text-3xl font-semibold mb-2" style={{ color: "var(--navy-950)", letterSpacing: "-0.025em" }}>Real rates by age</h2>
            <p className="text-sm mb-5" style={{ color: "var(--ink-600)" }}>Indicative all-in annual premium (this plan + the minimum required main contract). Your exact figure depends on health declaration and options.</p>
            <RateTable engineId={p.engineId} />
          </div>
        </section>

        {/* Contact — feeling it's a lot? */}
        <section className="py-12">
          <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
            <div className="rounded-[8px] p-8" style={{ background: "var(--board)" }}>
              <h2 className="text-2xl md:text-3xl font-semibold mb-2" style={{ color: "var(--on-board)", letterSpacing: "-0.02em" }}>A lot to take in? Just ask us.</h2>
              <p className="text-sm mb-6 max-w-2xl" style={{ color: "var(--navy-300)" }}>You don&apos;t have to decide alone. Tell us about you and we&apos;ll walk you through whether {p.shortName} is the right fit — on whichever channel you prefer.</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <Channel href={wa(`Hi! I have questions about ${p.name}.`)} source="plan_detail_channel" icon={<MessageCircle size={17} />} label="WhatsApp" sub="+66 61 196 5363" />
                <Channel href="https://line.me/ti/p/~@covercareTH" source="plan_detail_channel" icon={<Phone size={17} />} label="LINE" sub="@covercareTH" />
                <Channel href="mailto:covercareTH@gmail.com" icon={<Mail size={17} />} label="Email" sub="covercareTH@gmail.com" />
                <Channel href="/#contact" icon={<ArrowLeft size={17} style={{ transform: "rotate(-90deg)" }} />} label="Contact form" sub="Book a call" />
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

function Col({ icon, color, bg, title, items }: { icon: React.ReactNode; color: string; bg: string; title: string; items: string[] }) {
  return (
    <div className="rounded-[8px] p-6" style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", boxShadow: "var(--glass-shadow)" }}>
      <div className="flex items-center gap-2.5 mb-4">
        <span className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: bg, color }}>{icon}</span>
        <h3 className="font-semibold text-navy-900">{title}</h3>
      </div>
      <ul className="flex flex-col gap-2.5">
        {items.map((it) => (
          <li key={it} className="flex items-start gap-2 text-sm" style={{ color: "var(--ink-600)" }}>
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: color }} /> {it}
          </li>
        ))}
      </ul>
    </div>
  )
}

function Channel({ href, icon, label, sub, source }: { href: string; icon: React.ReactNode; label: string; sub: string; source?: string }) {
  const ext = href.startsWith("http")
  const className = "flex items-center gap-3 p-4 rounded-[8px] transition hover:-translate-y-0.5"
  const style: React.CSSProperties = { background: "var(--on-board-fill)", border: "1px solid var(--on-board-rule)" }
  const inner = (
    <>
      <span className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "var(--on-board-fill)", color: "var(--sky-300)" }}>{icon}</span>
      <div className="min-w-0">
        <div className="text-sm font-semibold text-white">{label}</div>
        <div className="text-xs truncate" style={{ color: "var(--navy-300)" }}>{sub}</div>
      </div>
    </>
  )

  if (href.includes("wa.me")) {
    return <WhatsAppLink source={source ?? "plan_detail_channel"} href={href} className={className} style={style}>{inner}</WhatsAppLink>
  }
  if (href.includes("line.me")) {
    return <LineLink source={source ?? "plan_detail_channel"} href={href} className={className} style={style}>{inner}</LineLink>
  }
  return (
    <a href={href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={className} style={style}>
      {inner}
    </a>
  )
}
