// Text and prices for the WhatsApp reply a visitor gets after pressing a plan button.
// Pure functions only: nothing here sends anything. The webhook in
// app/api/whatsapp/bird/route.ts and the sample page both read from this file, so
// what Tonkla reviews on the sample page is exactly what a customer would get.
//
// Plan facts come from the Allianz Ayudhya brochures only:
// - Double Care: English brochure "Version Sep 2026" + product presentation Jul 2026
// - First Class Ultra: English brochure Oct 2026
import { annualPremium, mainContract, type Gender } from "./quickRates"

export const WA_NUMBER = "66611965363"
export const MIN_AGE = 11
export const MAX_AGE = 70

interface PlanFacts {
  ref: string
  slug: string
  name: string
  get: string[]
  know: string[]
}

const ILLNESS_WAIT = "Illness is covered after the first 30 days"

function doubleCare(ref: string, slug: string, engine: { limit: string; doubled: string; room: string; doctor: string }): PlanFacts {
  return {
    ref,
    slug,
    name: `My Double Care ${engine.limit}M`,
    get: [
      `Up to ${engine.limit} million THB a year for hospital stays, at any hospital in Thailand`,
      `Room up to ${engine.room} THB a day, doctor visits up to ${engine.doctor} THB a day`,
      "ICU, surgery, lab tests and cancer treatment paid at actual cost, within the yearly limit",
      `The yearly limit doubles to ${engine.doubled} million if you're diagnosed with one of 10 listed critical illnesses, for that policy year and the next 4`,
    ],
    know: [
      ILLNESS_WAIT,
      "Regular outpatient visits are an optional add-on",
      "Treatment abroad is covered only in an emergency",
    ],
  }
}

/** Keyed by the engine id used in quickRates.ts and planContent.ts. */
export const REPLY_PLANS: Record<string, PlanFacts> = {
  mdc8: doubleCare("DC8", "my-double-care-8m", { limit: "8", doubled: "16", room: "3,000", doctor: "2,000" }),
  mdc15: doubleCare("DC15", "my-double-care-15m", { limit: "15", doubled: "30", room: "6,000", doctor: "4,000" }),
  fc80: {
    ref: "FC80",
    slug: "first-class-ultra-80m",
    name: "First Class Ultra 80M",
    get: [
      "Up to 80 million THB a year for hospital stays, at any hospital in Thailand",
      "Room up to 10,000 THB a day",
      "ICU, doctors, surgery and cancer treatment paid at actual cost, within the yearly limit",
      "Emergency hospital stays abroad, up to 3 million THB a year, if they start within 30 days of leaving Thailand",
    ],
    know: [
      ILLNESS_WAIT,
      "Regular outpatient visits and dental are optional add-ons",
    ],
  },
  fc100: {
    ref: "FC100",
    slug: "first-class-ultra-100m",
    name: "First Class Ultra 100M",
    get: [
      "Up to 100 million THB a year, at any hospital in Thailand",
      "Room up to 15,000 THB a day",
      "ICU, doctors, surgery and cancer treatment paid at actual cost, within the yearly limit",
      "Outpatient visits included at actual cost, up to 30 visits a year",
      "Emergency hospital stays abroad, up to 5 million THB a year, if they start within 30 days of leaving Thailand",
    ],
    know: [
      ILLNESS_WAIT,
      "Dental is included, up to 100,000 THB a year at 80% of the cost, after the first 12 months",
    ],
  },
}

export interface PlanPick {
  planId: string
  age: number
  gender: Gender
}

const money = (n: number) => n.toLocaleString("en-US")

export function isValidPick(p: PlanPick): boolean {
  return p.planId in REPLY_PLANS && Number.isInteger(p.age) && p.age >= MIN_AGE && p.age <= MAX_AGE
}

/** Same sum as the price on the plan pages: health plan + the required life policy. */
export function planEstimate({ planId, age, gender }: PlanPick): number | null {
  const health = annualPremium(planId, age, gender)
  const main = mainContract(age, gender, planId)
  return health == null || !main ? null : health + main.premium
}

export const refFor = ({ planId, age, gender }: PlanPick) =>
  `${REPLY_PLANS[planId].ref}-${age}${gender.toUpperCase()}`

/** What the button types into the visitor's WhatsApp. They can edit it before sending. */
export function visitorMessage(pick: PlanPick): string {
  const total = planEstimate(pick)
  return [
    `Hi, I'm interested in ${REPLY_PLANS[pick.planId].name}.`,
    `Age ${pick.age}, ${pick.gender === "m" ? "male" : "female"}`,
    total == null ? null : `Estimate on your website: ${money(total)} THB a year`,
    "",
    `Ref: ${refFor(pick)}`,
  ].filter((l) => l !== null).join("\n")
}

export const whatsappHref = (pick: PlanPick) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(visitorMessage(pick))}`

/** Reads the Ref line back. Anything that isn't a complete, known Ref returns null. */
export function parsePick(text: string): PlanPick | null {
  const m = text.match(/^Ref: ?(DC8|DC15|FC80|FC100)-(\d{2})([MF])\s*$/im)
  if (!m) return null
  const planId = Object.keys(REPLY_PLANS).find((id) => REPLY_PLANS[id].ref === m[1].toUpperCase())
  if (!planId) return null
  const pick: PlanPick = { planId, age: Number(m[2]), gender: m[3].toLowerCase() as Gender }
  return isValidPick(pick) ? pick : null
}

/** First bubble: price, what it covers, what to know. The price is worked out here, never read from the visitor's text. */
export function priceMessage(pick: PlanPick): string | null {
  const total = planEstimate(pick)
  if (total == null) return null
  const plan = REPLY_PLANS[pick.planId]
  return [
    "Hi 🙂 This is an automatic reply, so you have the numbers right away. Tonkla will read your chat and follow up personally.",
    `*${plan.name}*, age ${pick.age}, ${pick.gender === "m" ? "male" : "female"}\nAbout *${money(total)} THB a year*`,
    "This is an estimate, not an official quote. It includes the small life policy that the health plan has to come with. The final premium is set after Allianz Ayudhya reviews your application.",
    `What you get:\n${plan.get.map((g) => `• ${g}`).join("\n")}`,
    `Good to know:\n${plan.know.map((k) => `• ${k}`).join("\n")}`,
  ].join("\n\n")
}

/** Second bubble: only what the official quote needs. No health questions here on purpose. */
export function detailsMessage(): string {
  return [
    "For your official Allianz Ayudhya quote, Tonkla needs 4 things:",
    [
      "1. Date of birth",
      "2. Nationality",
      "3. Your job",
      "4. Do you live in Thailand now? If yes, for how long, and on which visa or work permit?",
    ].join("\n"),
    "Short answers are fine 🙂",
    "Tonkla will ask about your health separately, so please don't send medical details yet.",
  ].join("\n\n")
}

/** Step 2. Never sent automatically: Tonkla sends it after the visitor answers the 4 questions. */
export function healthMessage(): string {
  return [
    "Thanks, that's everything I need for your quote 🙂",
    "Next, a few health questions, so I can check that the plan will accept you:",
    [
      "1. Height and weight",
      "2. Any health conditions, or treatment in the past 5 years",
      "3. Have you ever stayed overnight in a hospital? If yes, when and what for?",
      "4. Any health insurance you have now",
    ].join("\n"),
    "My team and I use your answers only to check your eligibility and prepare your application with Allianz Ayudhya.",
    "If that's OK with you, reply \"OK\" with your answers. If you'd rather talk it through, tell me a good time to call.",
  ].join("\n\n")
}

export const autoReplies = (pick: PlanPick): string[] | null => {
  const price = priceMessage(pick)
  return price == null ? null : [price, detailsMessage()]
}
