import Navbar from "@/components/Navbar"
import Hero from "@/components/Hero"
import TrustBar from "@/components/TrustBar"
import OneStay from "@/components/OneStay"
import WhoWeHelp from "@/components/WhoWeHelp"
import Services from "@/components/Services"
import HowItWorks from "@/components/HowItWorks"
import GuideBanner from "@/components/GuideBanner"
import FAQ from "@/components/FAQ"
import ContactSection from "@/components/ContactSection"
import FloatingCTA from "@/components/FloatingCTA"
import Footer from "@/components/Footer"
import { hospitals } from "@/lib/hospitals-data"

// Counted here, on the server, so the hospital list stays out of the page's script.
const DIRECT = hospitals.filter((h) => h.claims.individual?.ipd === "cashless").length

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="fit-wide">
        <Hero direct={DIRECT} network={hospitals.length} />
        <TrustBar />
        <OneStay />
        <WhoWeHelp />
        <Services />
        <HowItWorks />
        <GuideBanner />
        {/* Reviews hidden until their source is confirmed (Dec 2026) */}
        <FAQ />
        <ContactSection home />
      </main>
      <Footer />
      <FloatingCTA />
    </>
  )
}
