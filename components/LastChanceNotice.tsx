import { AlarmClock, MessageCircle } from "lucide-react"
import WhatsAppLink from "@/components/WhatsAppLink"

const wa = (t: string) => `https://wa.me/66611965363?text=${encodeURIComponent(t)}`

// A strong, time-sensitive notice for a plan that is closing to new applicants.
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
      className={`rounded-2xl ${compact ? "px-4 py-3" : "px-5 py-4"} flex flex-col gap-2`}
      style={{ background: "#FFF1E6", border: "1.5px solid #F59E0B", color: "#7A3300", lineHeight: 1.5 }}
    >
      <div className="flex items-center gap-2 font-bold text-sm" style={{ color: "#9A3412" }}>
        <AlarmClock size={16} strokeWidth={2.5} aria-hidden /> {title}
      </div>
      <p className="text-sm">{body}</p>
      <WhatsAppLink
        source={source}
        href={wa(`Hi! I'd like to apply for ${planName} before it closes. Could you check my eligibility?`)}
        className="self-start flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-white transition-opacity hover:opacity-90"
        style={{ background: "#C2410C" }}
      >
        <MessageCircle size={13} strokeWidth={2.5} /> Apply before it closes
      </WhatsAppLink>
    </div>
  )
}
