// Small shared pieces for the "show, don't tell" pages. Same colours, fonts and cards as the site.
import { ChevronDown } from "lucide-react"

export const WRAP = "max-w-[75rem] mx-auto px-4 sm:px-6"
export const CARD: React.CSSProperties = { background: "#fff", border: "1px solid var(--ink-200)" }
export const waLink = (t: string) => `https://wa.me/66611965363?text=${encodeURIComponent(t)}`

export function Heading({ children, sub }: { children: React.ReactNode; sub?: React.ReactNode }) {
  return (
    <header className="mb-5 md:mb-7">
      <h2 className="font-black" style={{ color: "var(--navy-950)", fontSize: "clamp(1.55rem,3.5vw,2.5rem)", letterSpacing: "-0.03em", lineHeight: 1.12 }}>{children}</h2>
      {sub && <p className="text-base lg:text-lg mt-1.5" style={{ color: "var(--ink-600)" }}>{sub}</p>}
    </header>
  )
}

/** Folded text. It stays in the page's HTML, so search engines and screen readers still get it. */
export function Fold({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <details className={`group rounded-2xl ${className}`} style={CARD}>
      <summary className="flex items-center justify-between gap-3 px-4 min-h-12 py-2.5 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-sm font-semibold rounded-2xl" style={{ color: "var(--navy-700)" }}>
        {label}
        <ChevronDown size={18} aria-hidden className="shrink-0 transition-transform group-open:rotate-180" style={{ color: "var(--sky-700)" }} />
      </summary>
      <div className="px-4 pb-4 pt-1 text-sm" style={{ color: "var(--ink-700)" }}>{children}</div>
    </details>
  )
}
