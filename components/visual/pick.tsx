"use client"
// One age and sex for the whole page, so the price, the chart and the comparison always agree.
import { createContext, useContext, useState } from "react"
import type { Gender } from "@/lib/quickRates"

type Pick = { age: number; gender: Gender }
const Ctx = createContext<{ pick: Pick; setPick: (p: Pick) => void } | null>(null)

export function PickProvider({ children }: { children: React.ReactNode }) {
  const [pick, setPick] = useState<Pick>({ age: 35, gender: "m" })
  return <Ctx.Provider value={{ pick, setPick }}>{children}</Ctx.Provider>
}

export function usePick() {
  const c = useContext(Ctx)
  if (!c) throw new Error("usePick needs a PickProvider")
  return c
}
