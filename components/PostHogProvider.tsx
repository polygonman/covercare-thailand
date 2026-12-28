"use client"

import posthog from "posthog-js"
import { PostHogProvider as PHProvider } from "posthog-js/react"
import { POSTHOG_KEY, SITE_ENV } from "@/lib/analyticsConfig"

// Initialise at module load in the browser, not in a useEffect: child effects
// (PageViewTracker) run before a parent's effect, so an effect-based init
// missed the first page view of every visit — usually the only one.
if (typeof window !== "undefined" && POSTHOG_KEY && !posthog.__loaded) {
  posthog.init(POSTHOG_KEY, {
    // Reverse-proxied through our own domain → bypasses ad blockers
    // /ingest rewrites to us.i.posthog.com via next.config.ts
    api_host: "/ingest",
    ui_host: "https://us.posthog.com",
    capture_pageview: false, // handled manually via PageViewTracker
    capture_pageleave: true,
    persistence: "localStorage",
    // Web Vitals (LCP, INP, CLS) for PostHog performance monitoring
    capture_performance: { web_vitals: true },
    // A proxy hop (first seen on Netlify) corrupted posthog-js's pre-gzipped
    // body ("invalid GZIP data"). Uncompressed JSON is safe on any host.
    disable_compression: true,
  })
  // Tag every event so preview/test traffic can be filtered out of reports.
  posthog.register({ site_env: SITE_ENV })
}

export default function PostHogProvider({ children }: { children: React.ReactNode }) {
  if (!POSTHOG_KEY) return <>{children}</>
  return <PHProvider client={posthog}>{children}</PHProvider>
}
