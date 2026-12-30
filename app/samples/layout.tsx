import type { Metadata } from "next"

// Design samples for Tonkla to compare. Kept out of search results and the sitemap.
export const metadata: Metadata = { robots: { index: false, follow: false } }

export default function SamplesLayout({ children }: { children: React.ReactNode }) {
  return children
}
