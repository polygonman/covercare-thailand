// Numbers behind the pictures on the plan pages, read on 31 Dec 2026. Keep every value traceable to a brochure page.
// Double Care: Allianz Ayudhya Thai brochure (public/brochures/my-double-care.pdf, Version Apr 2026,
// pages 2, 3 and 5). Plan 1 = the 8M tier, plan 2 = the 15M tier.
// First Class Ultra: public/brochures/first-class-ultra-all-en.pdf and the Thai edition (Version Oct 2026,
// pages 2 to 7). Platinum = 80M, Beyond Platinum = 100M.
import type { LucideIcon } from "lucide-react"
import {
  Accessibility, Activity, Ambulance, Baby, BedDouble, Brain, ClipboardCheck, Droplets, Dumbbell, Glasses, HandHeart, HeartPulse, Leaf, Pill, Plane,
  Scissors, ScanLine, Smile, Sofa, Stethoscope, Syringe, Siren,
} from "lucide-react"

export type CoverItem = { icon: LucideIcon; label: string; value?: string; note?: string }

export type PlanVisual = {
  headline: string
  limit: { base: number; doubled?: number } // million baht a policy year
  second: { big: string; small: string } // the hero number that sets this plan apart
  roomPerDay: number
  doctorPerDay: number | null // null: paid at actual cost
  roomChoices: number[] // room prices in the example bill; it opens on the middle one
  renewTo: number
  full: CoverItem[]
  capped: CoverItem[]
  not: CoverItem[]
  moreExclusions: string[]
  startsAfter: { when: string; what: string }[]
  deductible?: { amount: number; without: number; with: number } // brochure example, man of 35, health plan part only
  clinicAddOn?: boolean // shows the choice of out-patient add-ons
  everyday?: { icon: LucideIcon; big: string; label: string; note: string }[] // everyday care that is already in the plan
}

const ROOMS_DC = [5000, 8000, 12000]
const ROOMS_FCU = [8000, 12000, 18000]

const DC_FULL: CoverItem[] = [
  { icon: Scissors, label: "Surgery" },
  { icon: Activity, label: "Intensive care" },
  { icon: HandHeart, label: "Nursing in hospital" },
  { icon: HeartPulse, label: "Cancer treatment" },
  { icon: Droplets, label: "Dialysis" },
  { icon: ScanLine, label: "Scans and lab tests for a stay" },
  { icon: Pill, label: "Medicine in hospital" },
  { icon: Siren, label: "Accident care within 24 hours" },
  { icon: Ambulance, label: "Emergency ambulance" },
]
const DC_NOT: CoverItem[] = [
  { icon: Stethoscope, label: "Everyday clinic visits", note: "You can add them" },
  { icon: Baby, label: "Pregnancy and childbirth" },
  { icon: Plane, label: "Treatment abroad", note: "Emergencies only" },
]
const DC_EXCLUSIONS = [
  "Conditions you were born with or genetic conditions, unless the cover has run for at least a year and signs first show after age 16",
  "Experimental treatment",
  "Sleep apnoea, sleep disorders and snoring",
  "Infertility treatment, sterilisation and contraception",
]
const DC_STARTS = [
  { when: "Day 1", what: "Your policy starts" },
  { when: "After 30 days", what: "Illness is covered" },
  { when: "After 12 months", what: "Check-up and vaccines" },
]

const FCU_FULL: CoverItem[] = [
  { icon: Scissors, label: "Surgery" },
  { icon: Activity, label: "Intensive care" },
  { icon: Stethoscope, label: "Doctors in hospital" },
  { icon: HeartPulse, label: "Cancer treatment" },
  { icon: Droplets, label: "Dialysis" },
  { icon: ScanLine, label: "Scans and lab tests for a stay" },
  { icon: Pill, label: "Medicine, in hospital and to take home" },
  { icon: Siren, label: "Accident care within 24 hours" },
  { icon: Ambulance, label: "Emergency ambulance" },
]
const FCU_EXCLUSIONS = [
  "Alternative medicine, such as Thai or Chinese traditional medicine and chiropractic",
  "Hospital stays to rest or recover, or for care by a general caregiver",
  "Tests and treatment that aren't medically necessary",
  "Planned treatment outside Thailand",
]

export const PLAN_VISUALS: Record<string, PlanVisual> = {
  "my-double-care-8m": {
    headline: "Our lowest price. ฿8M a year for hospital care in Thailand, and the limit doubles if you get one of 10 serious illnesses.",
    limit: { base: 8, doubled: 16 },
    second: { big: "฿16M", small: "a year after one of 10 serious illnesses" },
    roomPerDay: 3000,
    doctorPerDay: 2000,
    roomChoices: ROOMS_DC,
    renewTo: 89,
    full: DC_FULL,
    capped: [
      { icon: BedDouble, label: "Your room", value: "฿3,000", note: "a day" },
      { icon: Stethoscope, label: "Doctor visits in hospital", value: "฿2,000", note: "a day" },
      { icon: Pill, label: "Medicine to take home", value: "฿20,000", note: "a stay" },
      { icon: Syringe, label: "Check-up and vaccines", value: "฿1,000", note: "a year, from year 2" },
    ],
    not: DC_NOT,
    moreExclusions: DC_EXCLUSIONS,
    startsAfter: DC_STARTS,
    deductible: { amount: 30000, without: 19992, with: 14194 },
  },
  "my-double-care-15m": {
    headline: "฿15M a year for hospital care in Thailand. The limit doubles if you get one of 10 serious illnesses.",
    limit: { base: 15, doubled: 30 },
    second: { big: "฿30M", small: "a year after one of 10 serious illnesses" },
    roomPerDay: 6000,
    doctorPerDay: 4000,
    roomChoices: ROOMS_DC,
    renewTo: 89,
    full: DC_FULL,
    capped: [
      { icon: BedDouble, label: "Your room", value: "฿6,000", note: "a day" },
      { icon: Stethoscope, label: "Doctor visits in hospital", value: "฿4,000", note: "a day" },
      { icon: Pill, label: "Medicine to take home", value: "฿30,000", note: "a stay" },
      { icon: Syringe, label: "Check-up and vaccines", value: "฿2,500", note: "a year, from year 2" },
    ],
    not: DC_NOT,
    moreExclusions: DC_EXCLUSIONS,
    startsAfter: DC_STARTS,
  },
  "first-class-ultra-80m": {
    headline: "฿80M a year for hospital care in Thailand, with a better room and doctors paid at actual cost.",
    limit: { base: 80 },
    second: { big: "฿3M", small: "a year for emergency care abroad" },
    roomPerDay: 10000,
    doctorPerDay: null,
    roomChoices: ROOMS_FCU,
    renewTo: 98,
    full: FCU_FULL,
    capped: [
      { icon: BedDouble, label: "Your room", value: "฿10,000", note: "a day" },
      { icon: Plane, label: "Emergency care abroad, in the first 30 days of a trip", value: "฿3M", note: "a year" },
      { icon: Brain, label: "Mental health care in hospital", value: "฿400,000", note: "in total, from year 2" },
    ],
    not: [
      { icon: Stethoscope, label: "Clinic visits", note: "You can add them" },
      { icon: ClipboardCheck, label: "Check-ups, vaccines, rehab and dental", note: "Only if you add clinic visits at actual cost" },
      { icon: Baby, label: "Childbirth and eye care" },
    ],
    moreExclusions: FCU_EXCLUSIONS,
    startsAfter: [
      { when: "Day 1", what: "Your policy starts" },
      { when: "After 30 days", what: "Illness is covered" },
      { when: "After 12 months", what: "Check-ups and vaccines, if you add clinic visits at actual cost" },
    ],
    clinicAddOn: true,
  },
  "first-class-ultra-100m": {
    headline: "Our most complete plan. ฿100M a year, with clinic visits, dental and childbirth already in.",
    limit: { base: 100 },
    second: { big: "30", small: "clinic visits a year, paid at actual cost" },
    roomPerDay: 15000,
    doctorPerDay: null,
    roomChoices: ROOMS_FCU,
    renewTo: 98,
    full: FCU_FULL,
    capped: [
      { icon: BedDouble, label: "Your room", value: "฿15,000", note: "a day" },
      { icon: Plane, label: "Emergency care abroad, in the first 30 days of a trip", value: "฿5M", note: "a year" },
      { icon: Brain, label: "Mental health care in hospital", value: "฿500,000", note: "in total, from year 2" },
      { icon: Dumbbell, label: "Rehab visits", value: "฿30,000", note: "a year" },
      { icon: Accessibility, label: "Medical equipment", value: "฿10,000", note: "a year" },
    ],
    not: [
      { icon: Plane, label: "Planned treatment abroad", note: "Emergencies only" },
      { icon: Leaf, label: "Alternative medicine" },
      { icon: Sofa, label: "Hospital stays just to rest" },
    ],
    moreExclusions: FCU_EXCLUSIONS.slice(0, 3),
    startsAfter: [
      { when: "Day 1", what: "Your policy starts" },
      { when: "30 days", what: "Illness" },
      { when: "10 months", what: "Childbirth" },
      { when: "12 months", what: "Check-ups, vaccines, eye care" },
    ],
    everyday: [
      { icon: Stethoscope, big: "30 visits", label: "Clinic and doctor visits", note: "a year, at actual cost" },
      { icon: Smile, big: "฿100,000", label: "Dental", note: "a year, pays 80% of the bill" },
      { icon: Baby, big: "฿200,000", label: "Childbirth", note: "after 10 months, mothers aged 18 to 50" },
      { icon: Syringe, big: "฿80,000", label: "Vaccines", note: "a year, from year 2" },
      { icon: ClipboardCheck, big: "฿20,000", label: "Health check-up", note: "once a year, from year 2" },
      { icon: Glasses, big: "฿15,000", label: "Eye tests and glasses", note: "a year, from year 2, pays 80%" },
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
  doctorPerDay: 3000,
  treatment: 300000,
}

/** Splits the made-up bill between the plan and the customer. */
export function splitStay(roomPrice: number, plan: { roomPerDay: number; doctorPerDay: number | null }) {
  const { nights, doctorPerDay, treatment } = EXAMPLE_STAY
  const line = (perDay: number, cap: number | null) => ({ bill: perDay * nights, you: cap == null ? 0 : Math.max(0, perDay - cap) * nights })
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

// First Class Ultra 80M, clinic add-on with a set amount a visit (OPDMFCPD), the ฿3,000 plan.
// Company rate table, Apr 2026, job class 1 and 2. New applicants up to age 60 only.
export const SET_VISIT = { perVisit: 3000, maxAge: 60 }
export function setVisitPremium(age: number, gender: "m" | "f"): number | null {
  if (age < 11 || age > SET_VISIT.maxAge) return null
  return gender === "f" && age >= 16 ? 15050 : 10750
}
