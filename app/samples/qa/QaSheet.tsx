"use client"
// Working tool, never merged: shows a page of this site at phone width, cut into columns,
// and counts its words and length. /samples/qa?p=/&w=390&y=0&n=4&s=1&h=940&open=1
import { useEffect, useRef, useState } from "react"

type Cfg = { p: string; w: number; y: number; n: number; s: number; h: number; open: boolean; click: string }

const words = (t: string) => (t.match(/[\p{L}\p{N}฿][\p{L}\p{N}’'.,฿%-]*/gu) ?? []).length

export default function QaSheet() {
  const [cfg, setCfg] = useState<Cfg | null>(null)
  const [info, setInfo] = useState("")
  const [heights, setHeights] = useState<Record<number, number>>({})
  const seen = useRef(false)

  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    const num = (k: string, d: number) => Number(q.get(k) ?? d)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCfg({ p: q.get("p") ?? "/", w: num("w", 390), y: num("y", 0), n: num("n", 4), s: num("s", 1), h: num("h", 940), open: q.get("open") === "1", click: q.get("click") ?? "" })
  }, [])

  // The frames wait a moment, so a page snapshot taken on load stays small.
  const [ready, setReady] = useState(false)
  useEffect(() => { const t = setTimeout(() => setReady(true), 3500); return () => clearTimeout(t) }, [])

  if (!cfg || !ready) return <p>waiting</p>

  function loaded(i: number, f: HTMLIFrameElement) {
    setTimeout(() => {
      const d = f.contentDocument
      if (!d || !cfg) return
      if (cfg.open) d.querySelectorAll("details").forEach((x) => { x.open = true })
      if (cfg.click) d.querySelectorAll<HTMLElement>(cfg.click).forEach((x) => x.click())
      setTimeout(() => {
        f.style.height = "844px"
        const h = d.documentElement.scrollHeight
        setHeights((c) => ({ ...c, [i]: h }))
        if (seen.current) return
        seen.current = true
        const main = d.querySelector("main") as HTMLElement
        const over = [...d.querySelectorAll<HTMLElement>("main *")].filter((e) => e.getBoundingClientRect().right > cfg.w + 1 && !e.closest(".overflow-x-auto,.overflow-hidden,[aria-hidden]")).slice(0, 5).map((e) => e.tagName + "." + String(e.className).slice(0, 40))
        const small = new Set<string>()
        d.querySelectorAll<HTMLElement>("main *").forEach((e) => {
          if ([...e.childNodes].some((c) => c.nodeType === 3 && c.textContent?.trim()) && parseFloat(getComputedStyle(e).fontSize) < 12) small.add(e.textContent!.trim().slice(0, 24))
        })
        setInfo(
          `visible words ${words(main.innerText) - [...main.querySelectorAll("option")].length} | all words in HTML ${words([...main.querySelectorAll("*")].flatMap((e) => ["SCRIPT", "STYLE", "OPTION"].includes(e.tagName) ? [] : [...e.childNodes].filter((c) => c.nodeType === 3).map((c) => c.textContent)).join(" "))} | main ${main.offsetHeight}px = ${(main.offsetHeight / 844).toFixed(1)} screens | page ${h}px | scrollWidth ${d.documentElement.scrollWidth}/${cfg.w} | past edge: ${over.join("; ") || "none"} | under 12px: ${[...small].slice(0, 6).join("; ") || "none"} || ` +
            [...main.querySelectorAll("section")].filter((s) => !s.parentElement?.closest("section")).map((s) => `${(s.querySelector("h1,h2,h3")?.textContent ?? s.id ?? "?").trim().slice(0, 26)}: ${words(s.innerText)}w ${s.offsetHeight}px`).join(" / "),
        )
      }, 900)
    }, 1500)
  }

  return (
    <div style={{ background: "#444", minHeight: "100vh", padding: 4 }}>
      <p id="qa" style={{ color: "#fff", fontSize: 11, lineHeight: 1.3, margin: 0, minHeight: 28 }}>{info || "measuring"}</p>
      <div aria-hidden="true" style={{ display: "flex", gap: 6 }}>
        {Array.from({ length: cfg.n }, (_, i) => (
          <div key={i} style={{ width: cfg.w * cfg.s, height: cfg.h, overflow: "hidden", background: "#fff" }}>
            <iframe
              title={`part ${i + 1}`}
              tabIndex={-1}
              src={cfg.p}
              onLoad={(e) => loaded(i, e.currentTarget)}
              style={{ width: cfg.w, height: heights[i] ?? 844, border: 0, transformOrigin: "0 0", transform: `translateY(${-(cfg.y + (i * cfg.h) / cfg.s) * cfg.s}px) scale(${cfg.s})` }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
