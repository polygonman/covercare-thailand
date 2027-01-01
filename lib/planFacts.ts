// Plan facts for the plan pages, all taken from the Allianz Ayudhya brochures:
// Double Care checked 23 Dec 2026; First Class Ultra from the English edition, Version Oct 2026.
// Keep every value here traceable to a brochure. Nothing in this file is an estimate.

export type Stat = { big: string; small: string }

export const PLAN_STATS: Record<string, Stat[]> = {
  "my-double-care-8m": [
    { big: "฿8M", small: "a year, covered at any hospital in Thailand" },
    { big: "→ ฿16M", small: "after a first covered critical illness, for that year and the next 4" },
    { big: "฿3,000", small: "a day for your room" },
    { big: "11–70", small: "age to join, then renew each year to 89" },
  ],
  "my-double-care-15m": [
    { big: "฿15M", small: "a year, covered at any hospital in Thailand" },
    { big: "→ ฿30M", small: "after a first covered critical illness, for that year and the next 4" },
    { big: "฿6,000", small: "a day for your room" },
    { big: "11–70", small: "age to join, then renew each year to 89" },
  ],
  "first-class-ultra-80m": [
    { big: "฿80M", small: "a year, at hospitals in Thailand" },
    { big: "฿10,000", small: "a day for your room" },
    { big: "Add-on", small: "out-patient cover; the as-charged one also brings check-ups, vaccinations and rehab" },
    { big: "11–70", small: "age to join, then renew each year to 98" },
  ],
  "first-class-ultra-100m": [
    { big: "฿100M", small: "a year, at hospitals in Thailand" },
    { big: "฿15,000", small: "a day for your room" },
    { big: "30", small: "out-patient visits a year included, paid as charged" },
    { big: "11–70", small: "age to join, then renew each year to 98" },
  ],
}

export const PLAN_FIT: Record<string, { yes: string[]; no: string[] }> = {
  "my-double-care-8m": {
    yes: [
      "You want solid in-patient cover at our lowest price.",
      "A serious illness worries you: the limit doubles when you'd need it most.",
      "You'd like a lower premium: this tier has a ฿30,000-a-year deductible version.",
    ],
    no: [
      "You see a doctor often and want out-patient visits included (here it's an add-on).",
      "You want a room allowance above ฿3,000 a day.",
      "You want larger check-up and vaccination cover (here ฿1,000 a year after 12 months; First Class Ultra ฿100M includes far more).",
    ],
  },
  "my-double-care-15m": {
    yes: [
      "You plan to live in Thailand for years and want room to grow.",
      "You want a bigger limit than ฿8M without paying for First Class Ultra.",
      "A serious illness worries you: the limit doubles when you'd need it most.",
    ],
    no: [
      "You see a doctor often and want out-patient visits included (here it's an add-on).",
      "You want larger check-up and vaccination cover (here ฿2,500 a year after 12 months; First Class Ultra ฿100M includes far more).",
      "Price matters most: the ฿8M tier has a ฿30,000 deductible version.",
    ],
  },
  "first-class-ultra-80m": {
    yes: [
      "You want a high room allowance: ฿10,000 a day.",
      "You'd add clinic visits at actual cost and use the yearly check-up, vaccinations and rehab that come with them.",
      "You want much higher limits than Double Care without the flagship price.",
    ],
    no: [
      "You want out-patient visits included (an add-on here; included on ฿100M).",
      "You're planning a baby: childbirth cover is only on the ฿100M tier.",
      "Price matters most: Double Care costs less.",
    ],
  },
  "first-class-ultra-100m": {
    yes: [
      "You want out-patient visits and dental in one plan.",
      "You're planning a family: childbirth cover starts after 10 months.",
      "You want the highest limit and room allowance we offer.",
    ],
    no: [
      "Price matters most: this is our highest premium.",
      "You rarely see a doctor and mainly need in-patient cover.",
      "You want planned treatment abroad: outside Thailand only emergencies are covered (up to ฿5M a year).",
    ],
  },
}

export const COMPARE = {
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
    { label: "Deductible option", v: ["฿30,000 a year", false, false, false] },
    { label: "Keeps renewing to", v: ["Age 89", "Age 89", "Age 98", "Age 98"] },
  ] as { label: string; v: (string | false)[] }[],
}

// Claim timing and the 30-day rule are Tonkla's own guidance (Dec 2026).
export const CLAIM_STEPS = [
  { title: "At a direct-billing hospital", body: "Show your policy details at admission. The hospital bills Allianz Ayudhya for covered care, so you settle only what the plan doesn't cover." },
  { title: "Anywhere else", body: "You pay the hospital, then send us the receipts and documents within 30 days. We help you put the claim together." },
  { title: "When the money comes", body: "Most claims are paid in 3 to 7 days. If the company rechecks your medical history for an earlier condition, it can take about 90 days." },
]
