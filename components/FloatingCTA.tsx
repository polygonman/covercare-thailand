"use client"

import { MessageCircle } from "lucide-react"
import WhatsAppLink from "./WhatsAppLink"

export default function FloatingCTA() {
  return (
    <WhatsAppLink
      source="floating_cta"
      href={`https://wa.me/66611965363?text=${encodeURIComponent("Hi! I found your website and I'm interested in health insurance in Thailand.")}`}
      aria-label="Chat with our team"
      className="btn-card fixed bottom-5 right-5 z-50 cursor-pointer"
      style={{ paddingInline: 16 }}
    >
      <span
        className="flex items-center justify-center w-7 h-7 rounded-full flex-shrink-0"
        style={{ background: "var(--whatsapp)", color: "var(--whatsapp-ink)" }}
      >
        <MessageCircle size={15} strokeWidth={1.75} aria-hidden />
      </span>
      <span className="text-sm font-medium hidden sm:inline">Chat with our team</span>
    </WhatsAppLink>
  )
}
