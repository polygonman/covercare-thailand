"use client"
// A made-up hospital bill that shows who pays what, and why the room price matters.
import { useState } from "react"
import { BedDouble, Scissors, Stethoscope } from "lucide-react"
import { EXAMPLE_STAY, splitStay } from "@/lib/planVisuals"
import { thb } from "@/lib/quickRates"
import { CARD } from "./bits"

const YOU = "var(--coral-500)"
const PLAN = "var(--navy-700)"

function Bar({ bill, you }: { bill: number; you: number }) {
  return (
    <span className="flex gap-0.5 h-3 mt-1.5" aria-hidden>
      {bill > you && <span style={{ flex: bill - you, background: PLAN, borderRadius: you ? "3px 0 0 3px" : 3 }} />}
      {you > 0 && <span style={{ flex: you, minWidth: 5, background: YOU, borderRadius: "0 3px 3px 0" }} />}
    </span>
  )
}

export default function StayExample({ roomPerDay, doctorPerDay, roomChoices }: { roomPerDay: number; doctorPerDay: number | null; roomChoices: number[] }) {
  const [room, setRoom] = useState(roomChoices[1])
  const s = splitStay(room, { roomPerDay, doctorPerDay })
  const n = EXAMPLE_STAY.nights
  const lines = [
    { icon: BedDouble, label: `Room, ${n} nights at ${thb(room)}`, cap: `${thb(roomPerDay)} a night`, ...s.room },
    { icon: Stethoscope, label: `Doctor visits, ${n} days at ${thb(EXAMPLE_STAY.doctorPerDay)}`, cap: `${thb(doctorPerDay ?? 0)} a day`, ...s.doctor },
    { icon: Scissors, label: "Surgery, medicine and tests", cap: "", ...s.care },
  ]

  return (
    <div className="grid md:grid-cols-[1.25fr_1fr] gap-4">
      <div className="rounded-3xl p-4 sm:p-6" style={CARD}>
        <fieldset>
          <legend className="text-sm font-semibold text-navy-800 mb-2">Pick a room price a night</legend>
          <div className="grid grid-cols-3 gap-2">
            {roomChoices.map((r) => (
              <button
                key={r}
                type="button"
                aria-pressed={r === room}
                onClick={() => setRoom(r)}
                className="h-11 rounded-xl text-base font-semibold cursor-pointer"
                style={r === room ? { background: "var(--navy-700)", color: "#fff", border: "1px solid var(--navy-700)" } : { background: "#fff", color: "var(--navy-800)", border: "1px solid var(--ink-300)" }}
              >
                {thb(r)}
              </button>
            ))}
          </div>
        </fieldset>
        <ul className="mt-4">
          {lines.map((l) => (
            <li key={l.label} className="py-3" style={{ borderTop: "1px solid var(--ink-200)" }}>
              <span className="flex items-center gap-2 text-sm" style={{ color: "var(--navy-900)" }}>
                <l.icon size={17} strokeWidth={1.75} aria-hidden className="shrink-0" style={{ color: "var(--navy-700)" }} />
                <span className="flex-1">{l.label}</span>
                <strong>{thb(l.bill)}</strong>
              </span>
              <Bar bill={l.bill} you={l.you} />
              {l.you > 0 && <span className="block text-sm mt-1.5" style={{ color: "var(--ink-700)" }}>You pay {thb(l.you)}: the plan covers {l.cap}.</span>}
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-3xl p-5 sm:p-6 flex flex-col justify-center gap-4 lg:gap-6 lg:p-9" aria-live="polite" style={{ background: "var(--navy-900)" }}>
        <p className="text-sm lg:text-base" style={{ color: "var(--navy-200)" }}>Total bill {thb(s.bill)}</p>
        <div>
          <p className="flex items-center gap-2 text-sm font-semibold" style={{ color: "#fff" }}><span className="w-3 h-3 rounded-sm" aria-hidden style={{ background: "var(--sky-400)" }} /> The plan pays</p>
          <p className="text-3xl lg:text-5xl font-black" style={{ color: "#fff", letterSpacing: "-0.02em" }}>{thb(s.plan)}</p>
        </div>
        <div>
          <p className="flex items-center gap-2 text-sm font-semibold" style={{ color: "#fff" }}><span className="w-3 h-3 rounded-sm" aria-hidden style={{ background: YOU }} /> You pay</p>
          <p className="text-3xl lg:text-5xl font-black" style={{ color: "#fff", letterSpacing: "-0.02em" }}>{thb(s.you)}</p>
        </div>
        <span className="flex gap-0.5 h-4" aria-hidden>
          <span style={{ flex: s.plan, background: "var(--sky-400)", borderRadius: s.you ? "4px 0 0 4px" : 4 }} />
          {s.you > 0 && <span style={{ flex: s.you, minWidth: 6, background: YOU, borderRadius: "0 4px 4px 0" }} />}
        </span>
      </div>

      <p className="text-sm md:col-span-2" style={{ color: "var(--ink-600)" }}>
        <strong style={{ color: "var(--navy-900)" }}>Example only.</strong>{" "}
        We made up this bill; it isn&apos;t any hospital&apos;s price. It assumes a covered illness after the first 30 days and treatment Allianz Ayudhya accepts as necessary.
      </p>
    </div>
  )
}
