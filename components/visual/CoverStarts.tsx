// Waiting periods as a short timeline.
import { CARD } from "./bits"

export default function CoverStarts({ steps }: { steps: { when: string; what: string }[] }) {
  return (
    <div className="rounded-3xl p-4 sm:p-6" style={CARD}>
      <h3 className="text-base sm:text-lg font-bold mb-4" style={{ color: "var(--navy-950)" }}>When your cover starts</h3>
      <ol className="grid relative" style={{ gridTemplateColumns: `repeat(${steps.length}, 1fr)` }}>
        <span aria-hidden className="absolute top-[7px] h-0.5" style={{ left: `${50 / steps.length}%`, right: `${50 / steps.length}%`, background: "var(--sky-300)" }} />
        {steps.map((s, i) => (
          <li key={s.when} className="relative flex flex-col items-center text-center px-1">
            <span aria-hidden className="w-4 h-4 rounded-full" style={{ background: i ? "var(--navy-700)" : "#fff", border: "3px solid var(--navy-700)", boxShadow: "0 0 0 3px #fff" }} />
            <strong className="text-sm mt-2" style={{ color: "var(--navy-950)" }}>{s.when}</strong>
            <span className="text-[13px] leading-snug" style={{ color: "var(--ink-700)" }}>{s.what}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
