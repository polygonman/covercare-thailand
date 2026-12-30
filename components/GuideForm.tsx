"use client"

import { useState } from "react"
import { Download } from "lucide-react"
import { Analytics } from "@/lib/analytics"

/** The guide lives in /public, so it is served at the site root. */
export const GUIDE_PDF_PATH = "/expat-guide.pdf"

export default function GuideForm() {
  const [unlocked, setUnlocked] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitting(true)
    const data = new FormData(e.currentTarget)

    try {
      const res = await fetch("https://formspree.io/f/xzdodkda", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      })
      if (!res.ok) console.error("[guide] Formspree rejected the request", res.status)
    } catch (err) {
      console.error("[guide] Could not reach Formspree", err)
    } finally {
      // Give the visitor the guide either way — they did their part.
      setUnlocked(true)
      setSubmitting(false)
    }
  }

  if (unlocked) {
    return (
      <div className="text-center py-6">
        <div className="w-12 h-12 mx-auto mb-3 bg-teal-50 border border-teal-100 rounded-xl flex items-center justify-center">
          <Download size={22} className="text-teal-700" />
        </div>
        <h3 className="font-semibold text-gray-900 text-lg mb-2">Your guide is ready</h3>
        <p className="text-gray-500 text-sm mb-5">Download it now and keep it for when you need it.</p>
        <a
          href={GUIDE_PDF_PATH}
          download
          onClick={() => Analytics.guideDownloaded()}
          className="inline-flex items-center gap-2 bg-sky-600 text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-sky-700 transition-colors"
        >
          <Download size={16} />
          Download the guide (PDF)
        </a>
        <p className="mt-5 text-sm text-gray-500">
          Questions after reading it?{" "}
          <a href="/contact" className="text-sky-600 underline">
            Book a free consultation
          </a>
          .
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <input type="hidden" name="_subject" value="New guide download request" />
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Your name</label>
        <input
          name="name"
          required
          placeholder="First name"
          className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Email address</label>
        <input
          name="email"
          type="email"
          required
          placeholder="you@email.com"
          className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
      </div>
      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-sky-600 text-white py-3 rounded-lg font-semibold hover:bg-sky-700 transition-colors disabled:opacity-50"
      >
        {submitting ? "One moment..." : "Get the Free Guide →"}
      </button>
      <p className="text-xs text-gray-400 text-center">
        No spam. We never sell or share your details.
      </p>
    </form>
  )
}
