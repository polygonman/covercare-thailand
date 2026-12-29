import { render, screen, waitFor, fireEvent } from "@testing-library/react"
import { describe, it, expect, beforeAll, afterAll, vi } from "vitest"
import HospitalMap from "@/components/HospitalMap"
import HospitalDirectory from "@/components/HospitalDirectory"

const tileRows = (root: HTMLElement) =>
  new Set(
    [...root.querySelectorAll<HTMLImageElement>("img.leaflet-tile")].map(
      (t) => t.src.match(/\/(\d+)\.png$/)![1],
    ),
  )

describe("hospital map on a phone", () => {
  beforeAll(() => {
    // Leaflet treats any browser with window.orientation as a phone
    vi.stubGlobal("orientation", 0)
    vi.stubGlobal("ontouchstart", null)
    vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(440)
    vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockReturnValue(602)
  })
  afterAll(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it("asks for new tiles while the map is still being dragged", async () => {
    render(<HospitalMap hospitals={[]} />)
    const el = screen.getByLabelText(/Map showing/)
    await waitFor(() => expect(tileRows(el).size).toBeGreaterThan(0))
    const { Browser } = await import("leaflet")
    expect(Browser.mobile).toBe(true)
    const before = Math.max(...[...tileRows(el)].map(Number))

    const pane = el.querySelector(".leaflet-map-pane")!
    const finger = (clientY: number) => ({ touches: [{ clientX: 200, clientY, target: pane }] })
    fireEvent.touchStart(pane, finger(500))
    fireEvent.touchMove(pane, finger(400))
    fireEvent.touchMove(pane, finger(318))
    // No touchend: the finger is still down
    await waitFor(() => {
      expect(Math.max(...[...tileRows(el)].map(Number))).toBeGreaterThan(before)
    })
    fireEvent.touchEnd(pane)
  })

  it("keeps the map's layers inside their own stacking context", async () => {
    render(<HospitalDirectory hospitals={[]} provinces={[]} />)
    const el = await screen.findByLabelText(/Map showing/)
    expect(el.parentElement).toHaveClass("isolate")
  })
})
