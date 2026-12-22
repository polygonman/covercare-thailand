import type { Metadata } from "next"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import FloatingCTA from "@/components/FloatingCTA"
import ContactSection from "@/components/ContactSection"
import BookCallSection from "@/components/BookCallSection"
import HospitalRecommender from "@/components/HospitalRecommender"

export const metadata: Metadata = {
  title: "Contact Us — Free Health Insurance Advice",
  description: "Book a free consultation with our team — English-speaking health insurance advisors for foreigners in Thailand. WhatsApp, LINE, or email.",
  alternates: { canonical: "https://www.thaicovercare.com/contact" },
}

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <section className="py-8 bg-gradient-to-br from-sky-50 to-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-3">Get in Touch</h1>
            <p className="text-gray-600">
              No pressure, no jargon — just an honest conversation about your health insurance options in Thailand.
            </p>
          </div>
        </section>
        <ContactSection />

        {/* Hospital recommender */}
        <HospitalRecommender />

        {/* Booking by chat (the Calendly embed was unavailable) */}
        <BookCallSection />
      </main>
      <Footer />
      <FloatingCTA />
    </>
  )
}
