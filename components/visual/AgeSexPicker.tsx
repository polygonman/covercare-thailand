"use client"
import { MAX_AGE, MIN_AGE } from "@/lib/planReply"
import { usePick } from "./pick"

export default function AgeSexPicker() {
  const { pick, setPick } = usePick()
  const fill = `${((pick.age - MIN_AGE) / (MAX_AGE - MIN_AGE)) * 100}%`
  return (
    <div className="flex items-end gap-4">
      <label className="flex-1 min-w-0 text-sm font-semibold text-navy-800">
        <span className="flex items-baseline justify-between">Your age <span className="text-2xl font-black text-navy-900">{pick.age}</span></span>
        <input type="range" min={MIN_AGE} max={MAX_AGE} value={pick.age} onChange={(e) => setPick({ ...pick, age: Number(e.target.value) })} className="slider mt-3 mb-3 block" style={{ "--fill": fill } as React.CSSProperties} />
      </label>
      <div className="flex rounded-xl overflow-hidden shrink-0" role="group" aria-label="Sex" style={{ border: "1px solid var(--navy-700)" }}>
        {(["m", "f"] as const).map((g) => (
          <button key={g} type="button" aria-pressed={pick.gender === g} onClick={() => setPick({ ...pick, gender: g })} className="h-11 px-3.5 text-sm font-semibold cursor-pointer border-0" style={pick.gender === g ? { background: "var(--navy-700)", color: "#fff" } : { background: "#fff", color: "var(--navy-800)" }}>
            {g === "m" ? "Male" : "Female"}
          </button>
        ))}
      </div>
    </div>
  )
}
