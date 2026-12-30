const items = [
  "Allianz Authorised",
  "343 network hospitals",
  "English Support",
  "WhatsApp & LINE",
  "Direct billing at network hospitals",
]

export default function TrustBar() {
  return (
    <section style={{ borderTop: "1px solid var(--rule-warm)", borderBottom: "1px solid var(--rule-warm)" }}>
      <ul className="max-w-[1200px] mx-auto px-4 sm:px-6 py-4 flex flex-wrap justify-center gap-x-10 gap-y-2">
        {items.map((label) => (
          <li key={label} className="text-sm font-medium whitespace-nowrap" style={{ color: "var(--ink-600)" }}>
            {label}
          </li>
        ))}
      </ul>
    </section>
  )
}
