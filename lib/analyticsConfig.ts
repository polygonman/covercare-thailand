/**
 * Public analytics IDs. Both are meant to be public: they are shipped in every
 * page's HTML/JS anyway. The env vars still win when set, but the site no
 * longer goes silent when a host forgets them — which is what happened when the
 * site moved from Netlify to Vercel on 20 Nov 2026 (no page views after 24 Nov).
 *
 * GA4 property "thaicovercare" (535782512), web stream https://thaicovercare.com
 * PostHog project 408237 ("Default project", app URL https://www.thaicovercare.com)
 */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-MP2PBP55BL"
export const POSTHOG_KEY =
  process.env.NEXT_PUBLIC_POSTHOG_KEY || "phc_rS5WFFbE3kjsavjyBpVdaGGb9ZnFN6pLQCHbDmvWjFDy"

/** "production" on the live site, "preview" on Vercel previews, "development" locally. */
export const SITE_ENV =
  process.env.NEXT_PUBLIC_VERCEL_ENV || (process.env.NODE_ENV === "production" ? "production" : "development")
