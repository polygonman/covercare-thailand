// Marketing content for the 4 headline plans (detail pages + sales cards).
// Numbers/limits are factual; premiums are computed live from the rate engine.
export interface PlanContent {
  slug: string
  engineId: string // matches PLANS[].id in quickRates.ts
  name: string
  shortName: string
  tagline: string
  positioning: string
  bestFor: string
  benefits: string[]
  considerations: string[]
  planBetter: string[]
  coverageLabel: string
  network: string
  image: string
  brochure: string // official Thai brochure
  brochureEn?: string // English brochure, if there is one
  brochureEnSource?: "allianz" | "translation" // who made the English edition (default "allianz")
  accent: string // overlay gradient for the card/hero
  notice?: { title: string; body: string } // time-sensitive sales note shown on the card and detail page
}

// Allianz Ayudhya notice to agents, 23 Dec 2026: sales of My Double Care are extended to April 2027.
// The notice gives no exact day and no submit-by / approve-by rule, so neither is stated here.
// Tonkla: don't tell visitors there's no rush; it's open until April, but health can change, so start early.
export const DOUBLE_CARE_NOTICE = {
  title: "My Double Care is open to new applicants until April 2027",
  body: "Allianz Ayudhya has extended sales of My Double Care until April 2027. It's still worth starting early: your application is assessed on your health when you apply, and health can change. Message us and we'll check your eligibility and confirm the exact cut-off for your application.",
}

export const PLAN_CONTENT: PlanContent[] = [
  {
    slug: "my-double-care-8m",
    engineId: "mdc8",
    name: "My Double Care ฿8M",
    shortName: "Double Care ฿8M",
    tagline: "Best for budget",
    positioning:
      "Solid hospital protection at our most accessible price — with a built-in safety net that doubles your annual limit if a major critical illness ever strikes.",
    bestFor:
      "Ideal for expats who want dependable in-patient coverage without paying for the very top tier. A great fit if you're cost-conscious but still want real protection against a serious, expensive diagnosis.",
    benefits: [
      "฿8M annual limit that doubles to ฿16M after a first diagnosis of one of 10 covered critical illnesses, from the diagnosis date through the next 4 policy years",
      "Room & board up to ฿3,000 a day; ICU, surgery, lab tests, cancer treatment and dialysis paid as charged within the annual limit",
      "Covered at any hospital in Thailand. Direct billing works only at network hospitals; elsewhere you pay first and claim back",
      "Open to new applicants aged 11–70, renewable to age 89 with cover to age 90",
      "Optional OPD add-on for everyday doctor visits",
    ],
    considerations: [
      "Requires the main My Whole Life A99/20 (with dividend) contract at the minimum coverage for your age — this whole-life policy also builds some cash value over time",
      "OPD (out-patient) cover is an optional add-on, not included by default",
      "Focused on in-patient care; everyday clinic visits are covered only if you add OPD",
      "Lower annual limit than the higher tiers — generous for most needs, but compare if you expect very high-cost treatment",
      "Children aged 1 month 1 day to 10 years can join only this tier, with the ฿30,000-a-year deductible. The parent or payer must hold a qualifying Allianz Ayudhya as-charged in-patient health rider from the child's application until it's approved",
    ],
    planBetter: [
      "Add the OPD rider if you see doctors regularly — pick a per-visit limit that matches your habits",
      "Apply while you're younger to lock in a lower age band on your premium",
      "Choose this tier for strong, sensible cover at a friendlier price when you don't need ฿80M+ limits",
      "Ask about the ฿30,000-a-year deductible version — Allianz Ayudhya says it can cut the premium by about 30%",
    ],
    coverageLabel: "฿8M / year",
    network: "All hospitals",
    image: "/plan-images/double-care.jpg",
    brochure: "/brochures/my-double-care.pdf",
    accent: "linear-gradient(120deg, rgba(2,132,122,0.82), rgba(8,47,73,0.88))",
    brochureEn: "https://www.azay.co.th/content/dam/onemarketing/azay/azay-co-th-web3/document-download/brochures/Brochure-My-Health-Plus-Double-Care-EN.pdf",
    notice: DOUBLE_CARE_NOTICE,
  },
  {
    slug: "my-double-care-15m",
    engineId: "mdc15",
    name: "My Double Care ฿15M",
    shortName: "Double Care ฿15M",
    tagline: "Best overall · long-term",
    positioning:
      "Our popular middle tier — generous in-patient coverage and a doubling safety net, balanced for people who want long-term peace of mind without going to the very top.",
    bestFor:
      "Well-suited to expats who plan to stay in Thailand for years and want room-to-grow coverage. The sweet spot for anyone who finds the entry tier a little tight but doesn't need flagship limits.",
    benefits: [
      "฿15M annual limit that doubles to ฿30M after a first diagnosis of one of 10 covered critical illnesses, from the diagnosis date through the next 4 policy years",
      "Room & board up to ฿6,000 a day; ICU, surgery, lab tests, cancer treatment and dialysis paid as charged within the annual limit",
      "Covered at any hospital in Thailand. Direct billing works only at network hospitals; elsewhere you pay first and claim back",
      "Available for new applicants aged 11–70, renewable to age 89 with cover to age 90",
      "Optional OPD add-on for everyday out-patient visits",
    ],
    considerations: [
      "Requires the main My Whole Life A99/20 (with dividend) contract at the minimum coverage for your age — which also builds some cash value over time",
      "OPD (out-patient) cover is an optional add-on rather than standard",
      "Premiums sit above the entry tier, reflecting the higher annual limit",
      "For very high-cost treatment, the First Class Ultra tiers offer larger limits worth weighing up",
      "No deductible version on this tier — the ฿30,000 deductible is offered only on the ฿8M tier",
    ],
    planBetter: [
      "Pick this tier for a long-term home-base plan — it's the popular middle ground for a reason",
      "Add OPD if clinic visits are a regular part of your life",
      "Buy younger to secure a lower age band before premiums step up",
      "If the premium matters more than the higher limit, the ฿8M tier also comes in a ฿30,000-deductible version",
    ],
    coverageLabel: "฿15M / year",
    network: "All hospitals",
    image: "/plan-images/double-care.jpg",
    brochure: "/brochures/my-double-care.pdf",
    accent: "linear-gradient(120deg, rgba(0,66,128,0.82), rgba(8,30,66,0.9))",
    brochureEn: "https://www.azay.co.th/content/dam/onemarketing/azay/azay-co-th-web3/document-download/brochures/Brochure-My-Health-Plus-Double-Care-EN.pdf",
    notice: DOUBLE_CARE_NOTICE,
  },
  {
    slug: "first-class-ultra-80m",
    engineId: "fc80",
    name: "My First Class Ultra — Platinum ฿80M",
    shortName: "First Class Ultra ฿80M",
    tagline: "High limit · better room",
    positioning:
      "High-limit protection at hospitals in Thailand: ฿80M a year and ฿10,000 a day for your room, with check-ups, vaccinations and rehab when you add the as-charged out-patient (OPD) cover.",
    bestFor:
      "Designed for expats who want a much higher limit and room allowance than Double Care, with check-ups and vaccinations available through the as-charged OPD add-on. A strong choice if broad cover in Thailand matters more than price.",
    benefits: [
      "฿80M annual limit for substantial protection against major medical costs",
      "Room & board up to ฿10,000 a day; doctor fees, surgery, medicines and ICU room paid as charged within the annual limit",
      "With the as-charged OPD add-on: annual health check-up up to ฿15,000, vaccinations up to ฿50,000 and rehab up to ฿20,000 a year (check-ups and vaccinations after 12 months)",
      "Cover at hospitals in Thailand, with direct billing at network hospitals",
      "Open to new applicants aged 11–70, renewable each year to age 98 with cover to age 99",
    ],
    considerations: [
      "Requires the main My Whole Life A99/20 (with dividend) contract at the minimum coverage for your age — which also builds some cash value over time",
      "Premiums are higher than the Double Care tiers, reflecting the broader, higher-limit coverage",
      "OPD (out-patient) cover is an add-on: as charged up to 30 visits a year, or a per-visit limit of ฿400–6,000",
      "Dental is an add-on (up to ฿50,000 a year) and only with the as-charged OPD add-on; no eye or childbirth cover on this tier",
      "Illness is covered from 30 days after the rider starts. If your claims pass a set level, the company can add co-payment at renewal",
      "Outside Thailand only emergency treatment is covered: up to ฿3M a year, if treatment starts within 30 days of leaving Thailand",
    ],
    planBetter: [
      "Add OPD if you see doctors often, so everyday care matches your strong in-patient cover",
      "Choose this tier if you want a high room allowance without paying for the ฿100M flagship; add as-charged OPD to get check-ups and vaccinations",
      "Apply while younger to lock in a lower age band on a premium plan",
      "Compare it with Double Care ฿15M if most of what you need is in-patient cover",
    ],
    coverageLabel: "฿80M / year",
    network: "All hospitals · Platinum",
    image: "/plan-images/first-class.jpg",
    brochure: "/brochures/first-class-ultra-all.pdf",
    brochureEn: "/brochures/first-class-ultra-all-en.pdf",
    accent: "linear-gradient(120deg, rgba(120,86,20,0.78), rgba(10,22,46,0.92))",
  },
  {
    slug: "first-class-ultra-100m",
    engineId: "fc100",
    name: "My First Class Ultra — Beyond Platinum ฿100M",
    shortName: "First Class Ultra ฿100M",
    tagline: "Best of the best · flagship",
    positioning:
      "Our flagship plan — ฿100M a year, out-patient visits and dental included, plus eye care and childbirth cover, for those who want our most complete protection in Thailand.",
    bestFor:
      "Best for expats who want the most comprehensive coverage available and the comfort of knowing little is left out — including dental. A natural fit if you prefer maximum protection.",
    benefits: [
      "฿100M annual limit — the highest in our range",
      "Room & board up to ฿15,000 a day; doctor fees, surgery, medicines and ICU room paid as charged within the annual limit",
      "Out-patient visits included, paid as charged, up to 30 visits a year",
      "Dental up to ฿100,000 a year and eye care up to ฿15,000 a year, both paid at 80% (eye care after 12 months)",
      "Childbirth up to ฿200,000 (after 10 months, mother aged 18–50), check-ups up to ฿20,000 and vaccinations up to ฿80,000 a year",
      "Cover at hospitals in Thailand, with direct billing at network hospitals",
      "Available for new applicants aged 11–70, renewable each year to age 98 with cover to age 99",
    ],
    considerations: [
      "Requires the main My Whole Life A99/20 (with dividend) contract at the minimum coverage for your age — which also builds some cash value over time",
      "As the flagship, this is our highest-premium plan, reflecting the top limits and added dental cover",
      "Illness is covered from 30 days after the rider starts. If your claims pass a set level, the company can add co-payment at renewal",
      "Outside Thailand only emergency treatment is covered: up to ฿5M a year, if treatment starts within 30 days of leaving Thailand",
    ],
    planBetter: [
      "Choose this for the most complete protection in one plan, including dental",
      "Use the included out-patient visits for everyday care: up to 30 a year",
      "Buy younger to secure a lower age band before stepping into the flagship tier",
      "Plan childbirth timing around the 10-month wait if a baby is on the way",
    ],
    coverageLabel: "฿100M / year",
    network: "All hospitals · Beyond Platinum",
    image: "/plan-images/first-class.jpg",
    brochure: "/brochures/first-class-ultra-all.pdf",
    brochureEn: "/brochures/first-class-ultra-all-en.pdf",
    accent: "linear-gradient(120deg, rgba(67,40,120,0.8), rgba(8,16,40,0.92))",
  },
]

// The plan pictures are Allianz Ayudhya brochure covers with printed Thai text and a logo on the left.
// This shade sits over the left side so our heading stays readable and the printed text doesn't clash.
export const PLAN_IMAGE_SHADE =
  "linear-gradient(90deg, rgba(6,18,40,0.94) 0%, rgba(6,18,40,0.86) 45%, rgba(6,18,40,0.35) 80%, rgba(6,18,40,0.15) 100%)"

export const planBySlug = (slug: string) => PLAN_CONTENT.find((p) => p.slug === slug)

export const BROCHURE_EN_NOTE =
  "English brochure from Allianz Ayudhya. As the brochure itself says, the Thai version and the policy wording prevail if the two differ."

export const BROCHURE_EN_TRANSLATION_NOTE =
  "Unofficial English translation of the Allianz Ayudhya Thai brochure (March 2025 edition), for reference only. The Thai version and the policy wording prevail if the two differ."

export const brochureEnNote = (p: PlanContent) =>
  p.brochureEnSource === "translation" ? BROCHURE_EN_TRANSLATION_NOTE : BROCHURE_EN_NOTE
