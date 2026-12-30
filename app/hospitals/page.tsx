import type { Metadata } from "next"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import FloatingCTA from "@/components/FloatingCTA"
import HospitalDirectory from "@/components/HospitalDirectory"
import HospitalRecommender from "@/components/HospitalRecommender"
import CoverageChecker from "@/components/CoverageChecker"
import { hospitals, provinces, NETWORK_LIST_DATE_LABEL } from "@/lib/hospitals-data"
import { MapPin, Building2, Globe } from "lucide-react"

export const metadata: Metadata = {
  title: `Allianz Ayudhya Hospital Network in Thailand — ${hospitals.length} Hospitals`,
  description:
    `Find any of the ${hospitals.length} hospitals in the Allianz Ayudhya network across ${provinces.length} provinces, with direct billing or pay-first rules for each, checked ${NETWORK_LIST_DATE_LABEL}.`,
  openGraph: {
    title: `Allianz Ayudhya Hospital Network — ${hospitals.length} Hospitals Across Thailand`,
    description:
      "Browse every in-network hospital for your health insurance. Premier and Standard tiers with ratings, specialties, and Google Maps links.",
    url: "https://www.thaicovercare.com/hospitals",
  },
  alternates: { canonical: "https://www.thaicovercare.com/hospitals" },
}

const premierCount = hospitals.filter((h) => h.tier === "Premier").length
const standardCount = hospitals.filter((h) => h.tier === "Standard").length
const provinceCount = provinces.length

const stats = [
  { icon: Building2, value: `${hospitals.length}`, label: "Network hospitals" },
  { icon: MapPin, value: `${provinceCount}`, label: "Provinces covered" },
  { icon: Globe, value: `${premierCount}`, label: "Premier hospitals researched" },
]

export default function HospitalsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        {/* Hero */}
        {/* Above the filter bar's hidden top padding (see HospitalDirectory) until the bar sticks */}
        <div className="relative z-30">
        <section className="bg-gradient-to-br from-navy-800 to-navy-950 text-white py-16">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-sky-300 animate-pulse" />
              Checked on Allianz Ayudhya&apos;s hospital search — {NETWORK_LIST_DATE_LABEL}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight" style={{ color: "#fff" }}>
              {hospitals.length} Hospitals Across Thailand
            </h1>
            <p className="text-lg text-navy-200 max-w-2xl mx-auto mb-10">
              Every hospital in Allianz Ayudhya&apos;s network for health insurance — from Bangkok&apos;s
              international hospitals to provincial and university hospitals. Each one shows whether
              an individual policy gets direct billing there, or pays first and claims back.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap justify-center gap-6 md:gap-12">
              {stats.map(({ icon: Icon, value, label }) => (
                <div key={label} className="flex flex-col items-center">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className="w-5 h-5 text-sky-300" />
                    <span className="text-3xl font-bold">{value}</span>
                  </div>
                  <span className="text-sm text-navy-300">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Info bar */}
        <div className="bg-sky-50 border-b border-sky-100">
          <div className="max-w-6xl mx-auto px-4 py-3">
            <p className="text-sm text-navy-800 text-center">
              <strong>Premier</strong> hospitals ({premierCount}) are fully researched with quality
              scores, specialties, and advisor recommendations. &nbsp;
              <strong>Standard</strong> hospitals ({standardCount}) include phone numbers and
              Maps links, and most include Google ratings.
            </p>
          </div>
        </div>

        </div>

        {/* Interactive map + directory — map shown first */}
        <HospitalDirectory hospitals={hospitals} provinces={provinces} />

        {/* Coverage checker */}
        <CoverageChecker />

        {/* Recommender */}
        <HospitalRecommender />
      </main>
      <Footer />
      <FloatingCTA />
    </>
  )
}
