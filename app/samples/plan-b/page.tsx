import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import FloatingCTA from "@/components/FloatingCTA"
import PlanSample from "@/components/samples/PlanSample"

export const metadata = { title: "Sample plan page (bold navy)" }

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <PlanSample slug="my-double-care-15m" variant="b" />
      </main>
      <Footer />
      <FloatingCTA />
    </>
  )
}
