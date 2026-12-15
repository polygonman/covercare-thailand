import { Calendar, MessageCircle } from "lucide-react"
import WhatsAppLink from "./WhatsAppLink"
import LineLink from "./LineLink"

export const BOOK_CALL_WHATSAPP_HREF = `https://wa.me/66611965363?text=${encodeURIComponent(
  "Hi! I'd like to book a free 30-minute call about health insurance. My preferred day and time is: "
)}`

/**
 * Booking block on /contact. Replaces the Calendly embed, which showed
 * "This calendar is currently unavailable" — visitors could not book at all.
 * Booking now goes through the chat channels the team actually answers.
 */
export default function BookCallSection() {
  return (
    <section id="book" className="py-16 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 text-center">
          <div className="w-12 h-12 mx-auto mb-4 bg-teal-50 border border-teal-100 rounded-xl flex items-center justify-center">
            <Calendar size={22} className="text-teal-700" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Book a free 30-minute call</h2>
          <p className="text-slate-500 text-sm mb-6 max-w-md mx-auto">
            Send us the day and time that suits you on WhatsApp or LINE. We&apos;ll confirm the
            slot by chat — video call or in person in Bangkok, no form needed.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <WhatsAppLink
              source="book_call"
              href={BOOK_CALL_WHATSAPP_HREF}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{ background: "linear-gradient(160deg, #2EDF74, #25D366)" }}
            >
              <MessageCircle size={16} />
              Book on WhatsApp
            </WhatsAppLink>
            <LineLink
              source="book_call"
              href="https://line.me/ti/p/~@covercareTH"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{ background: "linear-gradient(160deg, #1ED674, #06C755)" }}
            >
              <MessageCircle size={16} />
              Book on LINE
            </LineLink>
          </div>
        </div>
      </div>
    </section>
  )
}
