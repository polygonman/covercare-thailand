"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, ArrowRight } from "lucide-react"

const links = [
  { href: "/plans", label: "Plans & rates" },
  { href: "/services", label: "Services" },
  { href: "/hospitals", label: "Hospitals" },
  { href: "/partners", label: "Partners" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Resources" },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Edge-aligned bar on the paper: wordmark, the links, one action */}
      <nav
        className="fixed top-0 inset-x-0 z-50"
        style={{ background: "color-mix(in oklab, var(--paper) 94%, transparent)", borderBottom: "1px solid var(--rule-warm)" }}
        aria-label="Primary"
      >
      <div className="max-w-[1200px] mx-auto h-16 px-4 sm:px-6 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" aria-label="covercare" className="flex items-center flex-shrink-0">
          <Image src="/logo-wordmark.svg" alt="covercare" width={116} height={26} priority />
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-0.5 flex-1 justify-center">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-navy-800 px-3 py-2 rounded-[6px] underline-offset-4 decoration-[var(--color-accent-2)] hover:underline transition-colors duration-150"
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-2 flex-shrink-0">
          <Link
            href="/contact"
            className="text-sm font-medium text-navy-800 px-3 py-2 rounded-[6px] hover:underline underline-offset-4"
          >
            Sign in
          </Link>
          <Link
            href="/#contact"
            className="btn-ink text-sm"
            style={{ minHeight: 40, padding: "0 16px" }}
          >
            Get a quote
            <ArrowRight size={14} strokeWidth={2} aria-hidden />
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-[6px] hover:bg-paper-2 transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          style={{ color: "var(--navy-700)", background: "transparent", border: "none", cursor: "pointer" }}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div
          className="md:hidden fixed z-40 flex flex-col gap-1"
          style={{
            top: 72,
            left: 12,
            right: 12,
            background: "var(--cotton)",
            border: "1px solid var(--rule-warm)",
            boxShadow: "var(--edge-stock), var(--cast-stock-lift)",
            borderRadius: 8,
            padding: 12,
          }}
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block text-navy-800 font-medium px-3 py-3 rounded-[6px] hover:bg-paper-2 transition-colors text-sm"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            onClick={() => setOpen(false)}
            className="btn-ink mt-2 justify-center text-sm"
          >
            Get a quote
          </Link>
        </div>
      )}
    </>
  )
}
