// A plan page that shows more than it tells: price, what's paid, the doubling limit, an example
// bill, the four plans and the claim steps as pictures, with the full wording folded underneath.
// Used for plans that have an entry in lib/planVisuals.ts; the others keep the text layout.
import Link from "next/link"
import { ArrowLeft, ArrowRight, CalendarClock, Check, FileDown, FileText, HeartPulse, Mail, MapPin, MessageCircle, UserRound } from "lucide-react"
import RateTable from "@/components/RateTable"
import CoverageChecker from "@/components/CoverageChecker"
import WhatsAppLink from "@/components/WhatsAppLink"
import LineLink from "@/components/LineLink"
import { CompareTable } from "@/components/PlanSections"
import { PLAN_IMAGE_SHADE, brochureEnNote, type PlanContent } from "@/lib/planContent"
import type { PlanVisual } from "@/lib/planVisuals"
import { PLAN_FIT } from "@/lib/planFacts"
import { planEstimate } from "@/lib/planReply"
import { thb } from "@/lib/quickRates"
import { PickProvider } from "./pick"
import { CARD, Fold, Heading, WRAP, waLink } from "./bits"
import PriceByAge from "./PriceByAge"
import CoverGrid from "./CoverGrid"
import DoublingChart from "./DoublingChart"
import StayExample from "./StayExample"
import PlanLadder from "./PlanLadder"
import ClaimPaths from "./ClaimPaths"
import CoverStarts from "./CoverStarts"
import Deductible from "./Deductible"
import ClinicAddOns from "./ClinicAddOns"
import EverydayCare from "./EverydayCare"
import DentalNote from "./DentalNote"

const WHITE = { background: "#fff" }
const GREY = { background: "var(--ink-50)" }
const WA_BTN = "inline-flex items-center justify-center gap-2 min-h-12 px-6 py-3 rounded-full text-base font-semibold text-white"
const WA_GREEN = { background: "#15803D" }

const applyCards = (renewTo: number) => [
  { icon: UserRound, title: "Age 11 to 70", text: `Then renew each year to ${renewTo}` },
  { icon: MapPin, title: "In Thailand now", text: "Valid visa or work permit, and a Thai phone number" },
  { icon: HeartPulse, title: "Tell us every health condition", text: "Leave one out and a claim can be refused" },
  { icon: FileText, title: "Comes with a life policy", text: "A small Whole Life A99/20, already in our prices" },
]

export default function VisualPlanPage({ p, v }: { p: PlanContent; v: PlanVisual }) {
  const at35 = planEstimate({ planId: p.engineId, age: 35, gender: "m" })
  const facts = [
    { big: `฿${v.limit.base}M`, small: "a year for hospital care" },
    v.second,
    { big: thb(v.roomPerDay), small: "a day for your room" },
    ...(at35 == null ? [] : [{ big: thb(at35), small: "a year for a healthy man of 35, estimate" }]),
  ]
  return (
    <PickProvider>
      <section className="relative pt-24 md:pt-28">
        <div style={{ backgroundImage: `${PLAN_IMAGE_SHADE}, ${p.accent}, url(${p.image})`, backgroundSize: "cover", backgroundPosition: "right center" }}>
          <div className={`${WRAP} py-8 md:py-14 lg:py-16 lg:grid lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:items-center`}>
            <div>
            <Link href="/plans" className="inline-flex items-center gap-1.5 text-sm mb-4 py-1" style={{ color: "rgba(255,255,255,0.85)" }}>
              <ArrowLeft size={15} aria-hidden /> All plans
            </Link>
            <h1 className="text-3xl md:text-5xl font-black max-w-3xl" style={{ color: "#fff", letterSpacing: "-0.03em", lineHeight: 1.05 }}>{p.name}</h1>
            <p className="text-lg md:text-xl mt-3 max-w-xl" style={{ color: "rgba(255,255,255,0.92)", lineHeight: 1.45 }}>{v.headline}</p>
            <a href="#price" className="inline-flex items-center gap-2 min-h-12 mt-6 px-6 rounded-full text-base font-semibold" style={{ background: "#fff", color: "var(--navy-900)" }}>
              See my price <ArrowRight size={17} aria-hidden />
            </a>
            </div>
            {/* Tablet and up: the pitch in four numbers and who it suits. A phone shows the same facts further down. */}
            <div className="hidden md:block mt-9 lg:mt-0">
              <dl className="grid grid-cols-4 lg:grid-cols-2 gap-3">
                {facts.map((f) => (
                  <div key={f.small} className="flex flex-col-reverse justify-end rounded-2xl p-4 lg:p-5" style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)" }}>
                    <dt className="text-sm leading-snug mt-1" style={{ color: "rgba(255,255,255,0.85)" }}>{f.small}</dt>
                    <dd className="text-2xl lg:text-4xl font-black" style={{ color: "#fff", letterSpacing: "-0.03em" }}>{f.big}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {PLAN_FIT[p.slug] && (
        <section className="hidden md:block py-12" style={WHITE}>
          <div className={WRAP}>
              <Heading>A good fit if</Heading>
              <ul className="grid grid-cols-3 gap-4">
                {PLAN_FIT[p.slug].yes.map((t) => (
                  <li key={t} className="flex gap-3 rounded-3xl p-5 text-base leading-snug" style={{ background: "var(--sky-50)", color: "var(--navy-950)" }}>
                    <Check size={22} strokeWidth={3} aria-hidden className="shrink-0" style={{ color: "#15803D" }} />{t}
                  </li>
                ))}
              </ul>
          </div>
        </section>
      )}

      <section className="py-9 md:py-12 scroll-mt-20" id="price" style={GREY}>
        <div className={WRAP}>
          <Heading>What you&apos;d pay</Heading>
          <PriceByAge engineId={p.engineId} source="plan_detail_top" />
          <div className="md:grid md:grid-cols-2 md:gap-6 md:items-start">
          <Fold label="Prices for every age, men and women" className={`mt-4 ${p.notice ? "" : "md:col-span-2"}`}>
            <RateTable engineId={p.engineId} />
          </Fold>
          {p.notice && (
            <p role="note" className="flex items-start gap-2.5 rounded-2xl px-4 py-3 mt-4 text-sm" style={{ background: "#FFF1E6", border: "1px solid #F59E0B", color: "#7A3300" }}>
              <CalendarClock size={18} aria-hidden className="shrink-0 mt-px" />
              <span>
                <strong>Open to new applicants until April 2027.</strong> Your health is checked when you apply, and it can change, so start early.{" "}
                <WhatsAppLink source="plan_detail_last_chance" href={waLink(`Hi! I'm interested in ${p.name}. Could you check my eligibility?`)} className="font-semibold underline" style={{ color: "#9A3412" }}>Check my eligibility</WhatsAppLink>
              </span>
            </p>
          )}
          </div>
          {v.deductible && <Deductible engineId={p.engineId} d={v.deductible} />}
        </div>
      </section>

      <section className="py-9 md:py-12" style={WHITE}>
        <div className={WRAP}>
          <Heading>What the plan pays for</Heading>
          <CoverGrid v={v} />
        </div>
      </section>

      <section className="py-9 md:py-12" style={GREY}>
        <div className={WRAP}>
          {v.limit.doubled && (
            <>
              <Heading sub="If you get one of 10 serious illnesses, your yearly limit doubles.">฿{v.limit.base}M becomes ฿{v.limit.doubled}M</Heading>
              <DoublingChart limit={{ base: v.limit.base, doubled: v.limit.doubled }} />
            </>
          )}
          {v.clinicAddOn && (
            <>
              <Heading sub="Start with hospital care. Add clinic visits only if you'll use them.">Hospital only, or clinic visits too?</Heading>
              <ClinicAddOns engineId={p.engineId} planName={p.shortName} />
              <DentalNote planName={p.shortName} />
            </>
          )}
          {v.everyday && (
            <>
              <Heading sub="On our other plans these are smaller, an add-on, or not offered.">Everyday care is already in</Heading>
              <EverydayCare items={v.everyday} />
              <DentalNote planName={p.shortName} />
            </>
          )}
        </div>
      </section>

      <section className="py-9 md:py-12" style={WHITE}>
        <div className={WRAP}>
          <Heading sub="Five nights in hospital with surgery.">Who pays what</Heading>
          <StayExample roomPerDay={v.roomPerDay} doctorPerDay={v.doctorPerDay} roomChoices={v.roomChoices} />
        </div>
      </section>

      <section className="py-9 md:py-12" style={GREY}>
        <div className={WRAP}>
          <Heading sub="Prices are estimates for the age and sex you picked above.">Or is another plan a better fit?</Heading>
          <PlanLadder current={p.slug} across />
          <Fold label="Compare every detail in a table" className="mt-4">
            <CompareTable slug={p.slug} />
          </Fold>
        </div>
      </section>

      <section className="py-9 md:py-12" style={WHITE}>
        <div className={WRAP}>
          <Heading>How the hospital gets paid</Heading>
          <div className="lg:grid lg:grid-cols-2 lg:gap-6">
            <ClaimPaths stacked />
            <div className="rounded-3xl overflow-hidden mt-5 lg:mt-0 lg:flex lg:flex-col lg:justify-center lg:bg-slate-50" style={{ border: CARD.border }}>
              <CoverageChecker />
            </div>
          </div>
        </div>
      </section>

      <section className="py-9 md:py-12" style={GREY} id="before-you-apply">
        <div className={WRAP}>
          <Heading>Before you apply</Heading>
          <ul className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 md:gap-4">
            {applyCards(v.renewTo).map((a) => (
              <li key={a.title} className="rounded-3xl p-4 sm:p-5" style={CARD}>
                <a.icon size={24} strokeWidth={1.75} aria-hidden style={{ color: "var(--navy-700)" }} />
                <strong className="block text-[15px] leading-snug mt-2.5" style={{ color: "var(--navy-950)" }}>{a.title}</strong>
                <span className="block text-sm leading-snug mt-1" style={{ color: "var(--ink-600)" }}>{a.text}</span>
              </li>
            ))}
          </ul>
          <div className="grid md:grid-cols-2 gap-4 mt-4 items-start">
            <CoverStarts steps={v.startsAfter} />
            <div className="flex flex-col gap-2.5">
              <Fold label="Read all the details">
                <Details title="Benefits" items={p.benefits} />
                <Details title="Things to know" items={p.considerations} />
                <Details title="Tips" items={p.planBetter} />
              </Fold>
              <Fold label="Official brochures (PDF)">
                <ul className="flex flex-col">
                  <li><a href={p.brochure} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-11 font-semibold underline" style={{ color: "var(--navy-700)" }}><FileDown size={16} aria-hidden /> Thai</a></li>
                  {p.brochureEn && <li><a href={p.brochureEn} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-11 font-semibold underline" style={{ color: "var(--navy-700)" }}><FileDown size={16} aria-hidden /> English</a></li>}
                </ul>
                {p.brochureEn && <p className="mt-1">{brochureEnNote(p)}</p>}
              </Fold>
              <WhatsAppLink source="plan_detail_eligibility" href={waLink(`Hi! Could you check if I can apply for ${p.name}?`)} className={`${WA_BTN} mt-1`} style={WA_GREEN}>
                <MessageCircle size={18} aria-hidden /> Check if I can apply
              </WhatsAppLink>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-14" style={WHITE}>
        <div className={WRAP}>
          <div className="rounded-3xl p-6 sm:p-9 lg:px-12 md:flex md:items-center md:justify-between md:gap-10" style={{ background: "linear-gradient(135deg, var(--navy-800), var(--navy-950))" }}>
            <div>
            <h2 className="text-2xl md:text-4xl font-black" style={{ color: "#fff", letterSpacing: "-0.02em" }}>Still have a question?</h2>
            <p className="text-base mt-1.5" style={{ color: "var(--navy-200)" }}>Ask a licensed advisor, in English.</p>
            </div>
            <div className="shrink-0">
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 mt-5 md:mt-0">
              <WhatsAppLink source="plan_detail_channel" href={waLink(`Hi! I have questions about ${p.name}.`)} className={WA_BTN} style={WA_GREEN}><MessageCircle size={18} aria-hidden /> WhatsApp</WhatsAppLink>
              <LineLink source="plan_detail_channel" href="https://line.me/ti/p/~@covercareTH" className={WA_BTN} style={{ background: "#fff", color: "var(--navy-900)" }}><MessageCircle size={18} aria-hidden style={{ color: "#06C755" }} /> LINE</LineLink>
            </div>
            <p className="flex flex-wrap gap-x-6 text-sm mt-4" style={{ color: "var(--navy-200)" }}>
              <a href="mailto:covercareTH@gmail.com" className="inline-flex items-center gap-1.5 min-h-11 underline"><Mail size={15} aria-hidden /> covercareTH@gmail.com</a>
              <Link href="/#contact" className="inline-flex items-center min-h-11 underline">Contact form</Link>
            </p>
            </div>
          </div>
        </div>
      </section>
    </PickProvider>
  )
}

function Details({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mb-4 last:mb-0">
      <h3 className="font-bold text-sm mb-1.5" style={{ color: "var(--navy-950)" }}>{title}</h3>
      <ul className="list-disc pl-5 space-y-1.5">{items.map((t) => <li key={t}>{t}</li>)}</ul>
    </div>
  )
}
