// What a hospital stay means with and without a plan, on the same made-up bill as the plan page.
// Shown from a tablet up; a phone keeps the shorter page.
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { EXAMPLE_STAY, PLAN_VISUALS, splitStay } from "@/lib/planVisuals"
import { planEstimate } from "@/lib/planReply"
import { thb } from "@/lib/quickRates"
import { CARD, Heading, WRAP } from "./visual/bits"

const ROOM = 8000
const YOU = "var(--coral-500)"

export default function OneStay() {
  const v = PLAN_VISUALS["my-double-care-15m"]
  const s = splitStay(ROOM, v)
  const price = planEstimate({ planId: "mdc15", age: 35, gender: "m" })
  return (
    <section className="hidden md:block py-16" style={{ background: "#fff" }}>
      <div className={WRAP}>
        <Heading sub={`Example: ${EXAMPLE_STAY.nights} nights with surgery, a ${thb(s.bill)} bill.`}>One hospital stay. Who pays?</Heading>
        <div className="grid grid-cols-2 gap-4 lg:gap-6">
          <div className="rounded-3xl p-6 lg:p-8" style={CARD}>
            <h3 className="text-lg font-bold" style={{ color: "var(--navy-950)" }}>Without insurance</h3>
            <p className="text-sm mt-5" style={{ color: "var(--ink-600)" }}>You pay</p>
            <p className="text-4xl lg:text-5xl font-black" style={{ color: "var(--navy-950)", letterSpacing: "-0.03em" }}>{thb(s.bill)}</p>
            <span className="block h-4 mt-5 rounded-[4px]" aria-hidden style={{ background: YOU }} />
            <p className="text-sm mt-3" style={{ color: "var(--ink-700)" }}>The whole bill is yours.</p>
          </div>
          <div className="rounded-3xl p-6 lg:p-8" style={{ background: "var(--navy-900)" }}>
            <h3 className="text-lg font-bold" style={{ color: "#fff" }}>With Double Care ฿{v.limit.base}M</h3>
            <div className="flex justify-between gap-4 mt-5">
              <div>
                <p className="text-sm" style={{ color: "var(--navy-200)" }}>You pay</p>
                <p className="text-4xl lg:text-5xl font-black" style={{ color: "#fff", letterSpacing: "-0.03em" }}>{thb(s.you)}</p>
              </div>
              <div className="text-right">
                <p className="text-sm" style={{ color: "var(--navy-200)" }}>The plan pays</p>
                <p className="text-2xl lg:text-3xl font-black mt-1.5" style={{ color: "var(--sky-300)", letterSpacing: "-0.03em" }}>{thb(s.plan)}</p>
              </div>
            </div>
            <span className="flex gap-0.5 h-4 mt-5" aria-hidden>
              <span style={{ flex: s.you, minWidth: 6, background: YOU, borderRadius: "4px 0 0 4px" }} />
              <span style={{ flex: s.plan, background: "var(--sky-400)", borderRadius: "0 4px 4px 0" }} />
            </span>
            <p className="text-sm mt-3" style={{ color: "var(--navy-200)" }}>
              Your share is the room: {thb(ROOM)} a night, and this plan covers {thb(v.roomPerDay)}.
            </p>
          </div>
        </div>
        <div className="flex items-start justify-between gap-8 mt-5">
          <p className="text-sm max-w-2xl" style={{ color: "var(--ink-600)" }}>
            <strong style={{ color: "var(--navy-900)" }}>Example only.</strong>{" "}
            We made up this bill; it isn&apos;t any hospital&apos;s price. It assumes a covered illness after the first 30 days and treatment Allianz Ayudhya accepts as necessary.
            {price != null && ` The plan costs about ${thb(price)} a year for a healthy man of 35.`}
          </p>
          <Link href="/plans/my-double-care-15m" className="shrink-0 inline-flex items-center gap-1.5 min-h-11 text-base font-semibold" style={{ color: "var(--navy-700)" }}>
            See this plan <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  )
}
