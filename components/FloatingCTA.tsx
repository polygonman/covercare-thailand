"use client"

import { useEffect, useState } from "react"
import { MessageCircle } from "lucide-react"
import WhatsAppLink from "./WhatsAppLink"

/**
 * On phones the floating button can sit on top of the price calculator's
 * controls or the contact buttons. Any element marked with
 * `data-hide-floating-cta` hides the button while it is on screen (small
 * screens only). Those areas already have their own WhatsApp / LINE buttons.
 */
export default function FloatingCTA() {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const targets = document.querySelectorAll("[data-hide-floating-cta]")
    if (!targets.length || typeof IntersectionObserver === "undefined") return
    const small = window.matchMedia("(max-width: 767px)")
    const visible = new Set<Element>()
    const update = () => setHidden(small.matches && visible.size > 0)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target)
          else visible.delete(e.target)
        }
        update()
      },
      { rootMargin: "0px 0px -80px 0px" }
    )
    targets.forEach((t) => observer.observe(t))
    small.addEventListener("change", update)
    return () => {
      observer.disconnect()
      small.removeEventListener("change", update)
    }
  }, [])

  return (
    <WhatsAppLink
      source="floating_cta"
      href={`https://wa.me/66611965363?text=${encodeURIComponent("Hi! I found your website and I'm interested in health insurance in Thailand.")}`}
      aria-label="Chat with our team"
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3 rounded-full transition-all duration-200 hover:scale-105 cursor-pointer ${
        hidden ? "opacity-0 pointer-events-none translate-y-4" : "opacity-100"
      }`}
      style={{
        background: "var(--glass-bg-strong)",
        backdropFilter: "var(--blur-md)",
        WebkitBackdropFilter: "var(--blur-md)",
        border: "1px solid var(--glass-border)",
        boxShadow: "var(--glass-shadow), 0 0 0 1px rgba(37,211,102,0.2)",
        color: "var(--navy-800)",
      }}
    >
      <span
        className="flex items-center justify-center w-7 h-7 rounded-full flex-shrink-0"
        style={{ background: "linear-gradient(160deg, #2EDF74, var(--whatsapp))", color: "#fff" }}
      >
        <MessageCircle size={15} strokeWidth={2.5} />
      </span>
      <span className="text-sm font-semibold hidden sm:inline text-navy-800">Chat with our team</span>
    </WhatsAppLink>
  )
}
