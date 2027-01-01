"use client"
// Three ways to buy First Class Ultra 80M: hospital only, or with one of the two clinic add-ons.
import { Check, MessageCircle, X } from "lucide-react"
import WhatsAppLink from "@/components/WhatsAppLink"
import { planEstimate } from "@/lib/planReply"
import { PLANS, opdPremium, thb } from "@/lib/quickRates"
import { SET_VISIT, setVisitPremium } from "@/lib/planVisuals"
import { usePick } from "./pick"
import { CARD, waLink } from "./bits"

export default function ClinicAddOns({ engineId, planName }: { engineId: string; planName: string }) {
  const { pick } = usePick()
  const base = planEstimate({ planId: engineId, ...pick })
  const opd = opdPremium(PLANS.find((x) => x.id === engineId)!, pick.age, pick.gender)
  const setVisit = setVisitPremium(pick.age, pick.gender)
  const who = `I'm ${pick.age}, ${pick.gender === "m" ? "male" : "female"}.`
  const options = [
    { name: "Hospital only", price: base, yes: ["Hospital stays"], no: ["Clinic visits", "Check-ups, vaccines and rehab", "Dental"] },
    { name: "With a set amount a visit", price: base == null || setVisit == null ? null : base + setVisit, yes: ["Hospital stays", `30 clinic visits a year, up to ${thb(SET_VISIT.perVisit)} each. You can choose from ฿400 to ฿6,000`], no: ["Check-ups, vaccines and rehab", "Dental"] },
    {
      name: "With clinic visits at actual cost",
      price: base == null || opd == null ? null : base + opd,
      yes: ["Hospital stays", "30 clinic visits a year, at actual cost", "Check-up ฿15,000, vaccines ฿50,000 and rehab ฿20,000 a year", "Dental can be added: ฿50,000 a year, pays 80%"],
      no: [],
    },
  ]
  return (
    <div>
      <ul className="grid gap-3 lg:gap-4 md:grid-cols-3">
        {options.map((o, i) => (
          <li key={o.name} className="rounded-3xl p-5 lg:p-6 flex flex-col" style={CARD}>
            <h3 className="text-base sm:text-lg font-bold" style={{ color: "var(--navy-950)" }}>{o.name}</h3>
            {o.price != null ? (
              <p className="mt-1"><strong className="text-2xl lg:text-3xl font-black" style={{ color: "var(--navy-900)", letterSpacing: "-0.02em" }}>{thb(o.price)}</strong> <span className="text-sm" style={{ color: "var(--ink-600)" }}>a year</span></p>
            ) : i === 1 && pick.age > SET_VISIT.maxAge ? (
              <p className="mt-1 text-base font-semibold" style={{ color: "var(--ink-700)" }}>New applicants up to age {SET_VISIT.maxAge} only</p>
            ) : (
              <WhatsAppLink source="plan_detail_opd" href={waLink(`Hi! How much is ${planName} ${o.name.charAt(0).toLowerCase()}${o.name.slice(1)}? ${who}`)} className="inline-flex items-center gap-1.5 min-h-11 text-base font-semibold underline self-start" style={{ color: "#15803D" }}>
                <MessageCircle size={17} aria-hidden /> Ask for this price
              </WhatsAppLink>
            )}
            <ul className="mt-3 space-y-2 text-sm lg:text-base leading-snug">
              {o.yes.map((t) => <li key={t} className="flex gap-2" style={{ color: "var(--navy-900)" }}><Check size={18} strokeWidth={3} aria-hidden className="shrink-0 mt-px" style={{ color: "#15803D" }} />{t}</li>)}
              {o.no.map((t) => <li key={t} className="flex gap-2" style={{ color: "var(--ink-600)" }}><X size={18} strokeWidth={2.5} aria-hidden className="shrink-0 mt-px" style={{ color: "#B42318" }} /><span><span className="sr-only">Not included: </span>{t}</span></li>)}
            </ul>
          </li>
        ))}
      </ul>
      <p className="text-sm mt-3" style={{ color: "var(--ink-600)" }}>Estimates for the age and sex you picked above, with the life policy included. Check-ups and vaccines come only with clinic visits at actual cost, and start after 12 months.</p>
    </div>
  )
}
