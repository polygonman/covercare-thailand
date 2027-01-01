// The company's Thai and English brochures disagree on when dental cover starts (the English one
// marks it "after 12 months", the Thai one doesn't). Until Allianz Ayudhya confirms, send people to us.
import { MessageCircle } from "lucide-react"
import WhatsAppLink from "@/components/WhatsAppLink"
import { waLink } from "./bits"

export default function DentalNote({ planName }: { planName: string }) {
  return (
    <p className="text-sm lg:text-base mt-3" style={{ color: "var(--ink-700)" }}>
      <strong style={{ color: "var(--navy-950)" }}>Planning dental work?</strong> The Thai and English brochures differ on when dental cover starts, so check with us before you book.{" "}
      <WhatsAppLink source="plan_detail_dental" href={waLink(`Hi! When does dental cover start on ${planName}?`)} className="inline-flex items-center gap-1.5 min-h-11 font-semibold underline" style={{ color: "#15803D" }}>
        <MessageCircle size={16} aria-hidden /> Ask about dental
      </WhatsAppLink>
    </p>
  )
}
