// Numbers behind the pictures on the plan pages. Double Care values were read on 31 Dec 2026
// from the Allianz Ayudhya Thai brochure (public/brochures/my-double-care.pdf, Version Apr 2026,
// pages 2, 3 and 5): plan 2 = the 15M tier. Keep every value traceable to a brochure page.
import type { LucideIcon } from "lucide-react"
import {
  Activity, Ambulance, Baby, BedDouble, Droplets, HandHeart, HeartPulse, Pill, Plane, Scissors, ScanLine, Stethoscope, Syringe, Siren,
} from "lucide-react"

export type CoverItem = { icon: LucideIcon; label: string; value?: string; note?: string }

export type PlanVisual = {
  headline: string
  limit: { base: number; doubled: number } // million baht a policy year
  roomPerDay: number
  doctorPerDay: number
  full: CoverItem[]
  capped: CoverItem[]
  not: CoverItem[]
  moreExclusions: string[]
  startsAfter: { when: string; what: string }[]
}

export const PLAN_VISUALS: Record<string, PlanVisual> = {
  "my-double-care-15m": {
    headline: "฿15M a year for hospital care in Thailand. The limit doubles if you get one of 10 serious illnesses.",
    limit: { base: 15, doubled: 30 },
    roomPerDay: 6000,
    doctorPerDay: 4000,
    full: [
      { icon: Scissors, label: "Surgery" },
      { icon: Activity, label: "Intensive care" },
      { icon: HandHeart, label: "Nursing in hospital" },
      { icon: HeartPulse, label: "Cancer treatment" },
      { icon: Droplets, label: "Dialysis" },
      { icon: ScanLine, label: "Scans and lab tests for a stay" },
      { icon: Pill, label: "Medicine in hospital" },
      { icon: Siren, label: "Accident care within 24 hours" },
      { icon: Ambulance, label: "Emergency ambulance" },
    ],
    capped: [
      { icon: BedDouble, label: "Your room", value: "฿6,000", note: "a day" },
      { icon: Stethoscope, label: "Doctor visits in hospital", value: "฿4,000", note: "a day" },
      { icon: Pill, label: "Medicine to take home", value: "฿30,000", note: "a stay" },
      { icon: Syringe, label: "Check-up and vaccines", value: "฿2,500", note: "a year, from year 2" },
    ],
    not: [
      { icon: Stethoscope, label: "Everyday clinic visits", note: "You can add them" },
      { icon: Baby, label: "Pregnancy and childbirth" },
      { icon: Plane, label: "Treatment abroad", note: "Emergencies only" },
    ],
    moreExclusions: [
      "Conditions you were born with or genetic conditions, unless the cover has run for at least a year and signs first show after age 16",
      "Experimental treatment",
      "Sleep apnoea, sleep disorders and snoring",
      "Infertility treatment, sterilisation and contraception",
    ],
    startsAfter: [
      { when: "Day 1", what: "Your policy starts" },
      { when: "After 30 days", what: "Illness is covered" },
      { when: "After 12 months", what: "Check-up and vaccines" },
    ],
  },
}

// The 10 illnesses that double the limit (brochure page 2). The policy's own definitions decide.
export const TEN_ILLNESSES = [
  "Heart attack",
  "Coronary bypass surgery",
  "Open-heart valve surgery",
  "Brain aneurysm that needs surgery",
  "Major stroke",
  "Invasive cancer",
  "Major organ or bone marrow transplant",
  "Surgery on the aorta",
  "Scoliosis surgery (unknown cause)",
  "Major burns",
]

// A made-up bill, only to show who pays what. Not any hospital's price.
export const EXAMPLE_STAY = {
  nights: 5,
  roomChoices: [5000, 8000, 12000],
  doctorPerDay: 3000,
  treatment: 300000,
}

/** Splits the made-up bill between the plan and the customer. */
export function splitStay(roomPrice: number, plan: { roomPerDay: number; doctorPerDay: number }) {
  const { nights, doctorPerDay, treatment } = EXAMPLE_STAY
  const line = (perDay: number, cap: number) => ({ bill: perDay * nights, you: Math.max(0, perDay - cap) * nights })
  const room = line(roomPrice, plan.roomPerDay)
  const doctor = line(doctorPerDay, plan.doctorPerDay)
  const care = { bill: treatment, you: 0 }
  const bill = room.bill + doctor.bill + care.bill
  const you = room.you + doctor.you
  return { room, doctor, care, bill, you, plan: bill - you }
}

// The four plans, for the picture that compares them. Same brochure facts as COMPARE in planFacts.ts.
export type LadderPlan = {
  slug: string
  engineId: string
  name: string
  limit: number
  doubled?: number
  room: string
  clinic: string
  clinicIn: boolean
  why: string
  until?: string
}

export const LADDER: LadderPlan[] = [
  { slug: "my-double-care-8m", engineId: "mdc8", name: "Double Care ฿8M", limit: 8, doubled: 16, room: "฿3,000", clinic: "Add-on", clinicIn: false, why: "Lowest price", until: "April 2027" },
  { slug: "my-double-care-15m", engineId: "mdc15", name: "Double Care ฿15M", limit: 15, doubled: 30, room: "฿6,000", clinic: "Add-on", clinicIn: false, why: "Good middle choice", until: "April 2027" },
  { slug: "first-class-ultra-80m", engineId: "fc80", name: "First Class Ultra ฿80M", limit: 80, room: "฿10,000", clinic: "Add-on", clinicIn: false, why: "High limit, better room" },
  { slug: "first-class-ultra-100m", engineId: "fc100", name: "First Class Ultra ฿100M", limit: 100, room: "฿15,000", clinic: "Included", clinicIn: true, why: "Clinic, dental and childbirth" },
]
