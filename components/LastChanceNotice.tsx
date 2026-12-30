import { CalendarClock, MessageCircle } from "lucide-react"
import WhatsAppLink from "@/components/WhatsAppLink"

const wa = (t: string) => `https://wa.me/66611965363?text=${encodeURIComponent(t)}`

// A time-sensitive sales notice for a plan (e.g. a set end date for new applications).
export default function LastChanceNotice({
  title,
  body,
  planName,
  source,
  compact = false,
}: {
  title: string
  body: string
  planName: string
  source: string
  compact?: boolean
}) {
  return (
    <div
      role="note"
      className={`rounded-[8px] ${compact ? "px-4 py-3" : "px-5 py-4"} flex flex-col gap-2`}
      style={{ background: "var(--cotton)", border: "1px solid var(--navy-900)", color: "var(--ink-700)", lineHeight: 1.5 }}
    >
      <div className="flex items-center gap-2 font-semibold text-sm" style={{ color: "var(--navy-950)" }}>
        <CalendarClock size={16} strokeWidth={1.75} aria-hidden /> {title}
      </div>
      <p className="text-sm">{body}</p>
      <WhatsAppLink
        source={source}
        href={wa(`Hi! I'm interested in ${planName}. Could you check my eligibility?`)}
        className="btn-ink self-start text-sm"
        style={{ minHeight: 40, padding: "0 16px" }}
      >
        <MessageCircle size={15} strokeWidth={1.75} aria-hidden /> Check my eligibility
      </WhatsAppLink>
    </div>
  )
}
