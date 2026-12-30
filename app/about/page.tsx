import type { Metadata } from "next"
import Link from "next/link"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import FloatingCTA from "@/components/FloatingCTA"
import WhatsAppLink from "@/components/WhatsAppLink"
import LineLink from "@/components/LineLink"
import { Shield, Heart, Globe, BadgeCheck, Trophy, LineChart, MessageCircle } from "lucide-react"
import { credentials } from "@/lib/credentials"

export const metadata: Metadata = {
  title: "Meet the Team — Your Health Insurance Advisors in Thailand",
  description:
    "Meet your licensed Allianz Ayudhya advisor for foreigners in Thailand: real prices, honest plan advice and help with hospital visits and claims.",
  openGraph: {
    title: "Meet the team — CoverCare Thailand",
    description: "Your licensed Allianz Ayudhya advisor for foreigners in Thailand.",
    url: "https://www.thaicovercare.com/about",
  },
  alternates: { canonical: "https://www.thaicovercare.com/about" },
}

// Tonkla, Dec 2026: photos may come later. Until then the card shows an initial, never a stock photo.
const ADVISOR_PHOTO: string | null = null

const licences = [
  credentials.lifeAgentLicence && { icon: BadgeCheck, label: "OIC life insurance agent licence", value: credentials.lifeAgentLicence },
  credentials.icLicence && { icon: LineChart, label: "Investment consultant (IC) licence", value: credentials.icLicence },
  credentials.mdrt && { icon: Trophy, label: "MDRT member no.", value: credentials.mdrt },
].filter(Boolean) as { icon: typeof BadgeCheck; label: string; value: string }[]

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <section className="py-16 bg-gradient-to-br from-sky-50 to-white">
          <div className="max-w-5xl mx-auto px-4">
            <div className="text-center mb-12">
              <span className="inline-flex items-center gap-1.5 bg-sky-50 border border-sky-100 text-navy-700 text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-widest">
                Meet the team
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                The team behind <span className="text-navy-700">every claim.</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                A licensed Allianz Ayudhya advisor for foreigners in Thailand — with you from the first question to the claim.
              </p>
            </div>

            {/* Advisor card */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8 mb-12 max-w-3xl mx-auto grid md:grid-cols-[auto_1fr] gap-6 items-start">
              <div className="w-28 h-28 md:w-36 md:h-36 rounded-3xl overflow-hidden flex items-center justify-center" style={{ background: "linear-gradient(135deg, var(--navy-700), var(--navy-950))" }}>
                {ADVISOR_PHOTO ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={ADVISOR_PHOTO} alt="Tonkla, Allianz Ayudhya advisor" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-white font-black text-5xl" style={{ fontFamily: "var(--font-jakarta)" }}>T</span>
                )}
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-sky-600">Founder · Allianz Ayudhya advisor</p>
                <h2 className="text-3xl font-bold text-gray-900 mt-1 mb-3">Tonkla</h2>
                <p className="text-gray-600 leading-relaxed mb-5">
                  Spent years working inside startup teams alongside expats, nomads, and tech employees in Thailand. Saw firsthand what foreigners actually need when the hospital bill arrives — and built CoverCare for them.
                </p>
                <ul className="space-y-2 mb-5">
                  {licences.map(({ icon: Icon, label, value }) => (
                    <li key={label} className="flex items-center gap-2 text-sm text-gray-700">
                      <Icon size={16} className="text-sky-600 shrink-0" />
                      <span>{label}: <strong className="font-semibold text-gray-900">{value}</strong></span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-gray-500 mb-5">You can check an agent licence number with the Office of Insurance Commission (OIC).</p>
                <div className="flex flex-wrap gap-2">
                  <WhatsAppLink source="about_card" href={`https://wa.me/66611965363?text=${encodeURIComponent("Hi Tonkla! I have a question about health insurance in Thailand.")}`} className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white" style={{ background: "linear-gradient(160deg,#2EDF74,#25D366)" }}>
                    <MessageCircle size={15} /> WhatsApp
                  </WhatsAppLink>
                  <LineLink source="about_card" href="https://line.me/ti/p/~@covercareTH" className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white" style={{ background: "#06C755" }}>
                    LINE
                  </LineLink>
                </div>
              </div>
            </div>

            {/* Origin story */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-12 max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Why we built CoverCare</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                CoverCare Thailand started when we noticed how many foreigners — nomads, retirees, long-stay
                residents — were underinsured or confused about their options in Thailand. Some were
                paying premium prices for the wrong plan. Others were skipping coverage because the websites
                were in Thai and the call centres were hard to reach.
              </p>
              <p className="text-gray-600 leading-relaxed">
                So we show real prices, explain the conditions in plain English, and stay with you when you need
                the hospital. Plan picked, claims handled with you.
              </p>
            </div>

            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 text-center">Why work with us</h2>
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {[
                { icon: Shield, title: "Licensed Advisor", desc: "Licensed to sell and service Allianz Ayudhya Life Insurance policies across Thailand. Every licence number is shown above." },
                { icon: Heart, title: "Help at the hospital", desc: "Most brokers stop at the signup. We check direct billing before a planned stay and help you with the claim documents." },
                { icon: Globe, title: "Foreigner-focused", desc: "English-speaking service for foreigners living in Thailand — working, retired or long-stay. Built around how you actually live here." },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="bg-white border border-gray-100 rounded-xl p-6 text-center shadow-sm">
                  <div className="bg-sky-50 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Icon size={22} className="text-sky-600" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                  <p className="text-sm text-gray-500">{desc}</p>
                </div>
              ))}
            </div>

            <div className="text-center">
              <Link href="/#contact" className="inline-block bg-sky-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-sky-700 transition-colors">
                Talk to our team
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingCTA />
    </>
  )
}
