import Link from "next/link"
import { ArrowRight } from "lucide-react"

// The guide is a document, so it is shown as one: a cotton cover sheet on the desk.
export default function GuideBanner() {
  return (
    <section className="desk py-16 md:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid md:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] gap-10 items-center">
        <div>
          <p className="text-sm font-medium mb-2" style={{ color: "var(--ink-500)" }}>Free Resource</p>
          <h2 className="text-2xl md:text-[2.25rem] mb-3 max-w-xl" style={{ color: "var(--navy-950)" }}>
            The Expat&apos;s Complete Guide to Health Insurance in Thailand
          </h2>
          <p className="text-[15px] leading-relaxed max-w-lg mb-6" style={{ color: "var(--ink-600)" }}>
            Plain-English PDF covering plans, hospitals, claims, and visas — written by a licensed Allianz Ayudhya advisor.
          </p>
          <Link href="/guide" className="btn-ink text-sm">
            Download Free Guide <ArrowRight size={15} strokeWidth={2} aria-hidden />
          </Link>
        </div>
        <div className="hidden md:block" aria-hidden="true">
          <div className="stock rounded-[4px] aspect-[1/1.3] max-w-[260px] ml-auto p-6 flex flex-col rotate-[2deg]">
            <span className="text-[11px]" style={{ color: "var(--ink-500)" }}>CoverCare Thailand</span>
            <span className="mt-6 text-lg font-semibold leading-tight" style={{ color: "var(--navy-950)", letterSpacing: "-0.03em" }}>
              The Expat&apos;s Complete Guide to Health Insurance in Thailand
            </span>
            <span className="mt-auto pt-4 text-[11px]" style={{ color: "var(--ink-500)", borderTop: "1px solid var(--rule-warm)" }}>
              Plans, hospitals, claims, visas
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
