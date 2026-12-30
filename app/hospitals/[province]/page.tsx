import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import FloatingCTA from "@/components/FloatingCTA"
import WhatsAppLink from "@/components/WhatsAppLink"
import {
  hospitals,
  provinceToSlug,
  slugToProvince,
  hospitalsByProvince,
  NETWORK_LIST_DATE_LABEL,
} from "@/lib/hospitals-data"
import type { Hospital } from "@/lib/hospitals-data"
import ClaimRights from "@/components/ClaimRights"
import { guideFor } from "@/lib/province-guides"
import type { ProvinceFaq } from "@/lib/province-guides"
import {
  MapPin, Star, Phone, ExternalLink, Award,
  Building2, ChevronRight, MessageCircle, ArrowLeft,
  Info, Stethoscope, Navigation, HelpCircle, CheckCircle2
} from "lucide-react"

const BASE = "https://www.thaicovercare.com"

// ─── Static params ─────────────────────────────────────────────────────────────
export function generateStaticParams() {
  const provinces = [...new Set(hospitals.map((h) => h.province))]
  return provinces.map((p) => ({ province: provinceToSlug(p) }))
}

// ─── Province helpers ───────────────────────────────────────────────────────
// Approximate provincial-capital coordinates for provinces whose hospitals have
// no map coordinates yet (added from the Dec 2026 network list).
const PROVINCE_CENTRE: Record<string, { lat: number; lng: number }> = {
  Chachoengsao: { lat: 13.69, lng: 101.07 },
  Chanthaburi: { lat: 12.61, lng: 102.1 },
  Nan: { lat: 18.78, lng: 100.78 },
  Narathiwat: { lat: 6.43, lng: 101.82 },
  "Nong Bua Lam Phu": { lat: 17.2, lng: 102.44 },
  "Phang Nga": { lat: 8.45, lng: 98.53 },
  Phatthalung: { lat: 7.62, lng: 100.08 },
  "Prachin Buri": { lat: 14.05, lng: 101.37 },
  Ranong: { lat: 9.96, lng: 98.64 },
  "Samut Songkhram": { lat: 13.41, lng: 100.0 },
  Satun: { lat: 6.62, lng: 100.07 },
  "Sing Buri": { lat: 14.89, lng: 100.4 },
  Surin: { lat: 14.88, lng: 103.49 },
  Uttaradit: { lat: 17.62, lng: 100.1 },
}

function centroid(hs: Hospital[]): { lat: number; lng: number } | null {
  const pts = hs.filter((h) => h.lat && h.lng)
  if (!pts.length) return hs.length ? PROVINCE_CENTRE[hs[0].province] ?? null : null
  return {
    lat: pts.reduce((s, h) => s + (h.lat as number), 0) / pts.length,
    lng: pts.reduce((s, h) => s + (h.lng as number), 0) / pts.length,
  }
}

function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 6371
  const dLat = ((b.lat - a.lat) * Math.PI) / 180
  const dLng = ((b.lng - a.lng) * Math.PI) / 180
  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(x))
}

// Provinces on opposite shores of the Gulf of Thailand look close in a straight
// line but are far apart by road, so never suggest one for the other.
const EAST_GULF = new Set(["Chonburi", "Rayong", "Trat", "Sa Kaeo", "Chanthaburi", "Chachoengsao", "Prachin Buri"])
const WEST_GULF = new Set([
  "Prachuap Khiri Khan", "Phetchaburi", "Chumphon", "Surat Thani",
  "Nakhon Si Thammarat", "Songkhla",
])
function acrossGulf(a: string, b: string) {
  return (EAST_GULF.has(a) && WEST_GULF.has(b)) || (WEST_GULF.has(a) && EAST_GULF.has(b))
}

/** Nearby provinces with researched (Premier) hospitals, by straight-line distance. */
function nearbyCentres(province: string, hs: Hospital[]) {
  const here = centroid(hs)
  if (!here) return []
  return [...new Set(hospitals.map((h) => h.province))]
    .filter((p) => p !== province && !acrossGulf(province, p))
    .map((p) => {
      const phs = hospitalsByProvince(p)
      const c = centroid(phs)
      return {
        name: p,
        slug: provinceToSlug(p),
        premier: phs.filter((h) => h.tier === "Premier").length,
        total: phs.length,
        km: c ? distanceKm(here, c) : Infinity,
      }
    })
    .filter((p) => p.premier > 0 && Number.isFinite(p.km))
    .sort((a, b) => a.km - b.km)
    .slice(0, 3)
}

const individual = (h: Hospital) => h.claims.individual

/** Hospitals that bill inpatient care directly for an individual policy, with no conditions or open checks. */
function ipdDirectCount(hs: Hospital[]) {
  return hs.filter((h) => individual(h)?.ipd === "cashless" && !h.ipdConditional && !h.checkFirst).length
}

/** Fills the {placeholders} in a province's search wording from the hospital data. */
function fillCounts(text: string, hs: Hospital[]) {
  return text
    .replaceAll("{total}", String(hs.length))
    .replaceAll("{ipdDirect}", String(ipdDirectCount(hs)))
    .replaceAll("{date}", NETWORK_LIST_DATE_LABEL)
}

function provinceFaqs(province: string, hs: Hospital[]): ProvinceFaq[] {
  const guide = guideFor(province)
  const generated: ProvinceFaq[] = [
    {
      q: `How do I check that a hospital in ${province} will bill my insurance directly?`,
      a: (() => {
        const ind = individual
        const ipd = ipdDirectCount(hs)
        const opd = hs.filter((h) => ind(h)?.opd === "cashless" && !h.checkFirst).length
        const cond = hs.filter((h) => (ind(h)?.ipd === "cashless" && h.ipdConditional) || h.checkFirst).length
        const susp = hs.filter((h) => ind(h)?.ipd === "suspended" || ind(h)?.opd === "suspended").length
        const n = (k: number) => `${k} hospital${k !== 1 ? "s" : ""}`
        const extra = [
          cond > 0 ? `${n(cond)} offer${cond === 1 ? "s" : ""} direct billing only with conditions or need a check first` : "",
          susp > 0 ? `${n(susp)} ha${susp === 1 ? "s" : "ve"} direct billing suspended for now` : "",
        ].filter(Boolean)
        return `Our directory lists ${n(hs.length)} in ${province}. Allianz Ayudhya's hospital search on ${NETWORK_LIST_DATE_LABEL} shows that, for an individual health policy, ${n(ipd)} here bill inpatient care directly and ${n(opd)} bill outpatient visits directly${extra.length ? `, while ${extra.join(" and ")}` : ""}. Where a hospital is marked "pay first, claim back", you pay the bill and send the claim afterwards. Direct billing also depends on your plan and the insurer's approval, and these rules can change, so before a planned admission check with the hospital's insurance desk or message us and we will confirm it for you.`
      })(),
    },
    {
      q: `Are outpatient visits in ${province} covered?`,
      a: `It depends on your plan. Some health plans cover in-patient stays only, and doctor visits without an overnight stay need an outpatient (OPD) benefit. Check your policy schedule, or ask us to look at it with you.`,
    },
  ]
  return [...(guide?.faqs ?? []), ...generated]
}

// ─── Metadata ──────────────────────────────────────────────────────────────────
export async function generateMetadata({
  params,
}: {
  params: Promise<{ province: string }>
}): Promise<Metadata> {
  const { province: slug } = await params
  const province = slugToProvince(slug)
  if (!province) return { title: "Not Found" }

  const hs = hospitalsByProvince(province)
  const premier = hs.filter((h) => h.tier === "Premier")

  const guide = guideFor(province)
  const search = guide?.search
  const title = search?.title ?? `Health Insurance Hospitals in ${province} — Allianz Ayudhya Network`
  const description = search
    ? fillCounts(search.description, hs)
    : guide
    ? guide.meta
    : `Find all ${hs.length} Allianz Ayudhya Life in-network hospital${hs.length !== 1 ? "s" : ""} in ${province}${premier.length ? `, including ${premier.length} Premier-researched hospital${premier.length !== 1 ? "s" : ""}` : ""}.`

  return {
    title: search ? { absolute: title } : title,
    description,
    openGraph: {
      title,
      description,
      url: `${BASE}/hospitals/${slug}`,
    },
    alternates: { canonical: `${BASE}/hospitals/${slug}` },
  }
}

// ─── JSON-LD ───────────────────────────────────────────────────────────────────
function ProvinceJsonLd({ province, hs }: { province: string; hs: Hospital[] }) {
  const items = hs
    .filter((h) => h.lat && h.lng)
    .slice(0, 20)
    .map((h) => ({
      "@type": "MedicalOrganization",
      name: h.name,
      ...(h.nameTh && { alternateName: h.nameTh }),
      address: {
        "@type": "PostalAddress",
        addressRegion: province,
        addressCountry: "TH",
      },
      ...(h.phone && { telephone: h.phone }),
      ...(h.website && { url: h.website }),
      ...(h.lat && h.lng && {
        geo: { "@type": "GeoCoordinates", latitude: h.lat, longitude: h.lng },
      }),
      ...(h.googleRating && {
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: h.googleRating,
          reviewCount: h.googleReviews ?? 1,
          bestRating: 5,
        },
      }),
    }))

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `Allianz Ayudhya Hospitals in ${province}`,
          description: `In-network hospitals for Allianz Ayudhya Life insurance in ${province}, Thailand`,
          numberOfItems: hs.length,
          itemListElement: items.map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item,
          })),
        }),
      }}
    />
  )
}

function FaqJsonLd({ faqs }: { faqs: ProvinceFaq[] }) {
  if (!faqs.length) return null
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      }}
    />
  )
}

// ─── Score bar ────────────────────────────────────────────────────────────────
function ScoreBar({ label, value }: { label: string; value: number | null }) {
  if (!value) return null
  return (
    <div>
      <div className="flex justify-between mb-0.5 text-xs">
        <span className="text-slate-500">{label}</span>
        <span className="font-semibold text-slate-700">{value}/10</span>
      </div>
      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div className="h-full bg-sky-500 rounded-full" style={{ width: `${value * 10}%` }} />
      </div>
    </div>
  )
}

// ─── Premier card ─────────────────────────────────────────────────────────────
function PremierCard({ h }: { h: Hospital }) {
  const isJCI = h.accreditation.includes("JCI")
  const waText = encodeURIComponent(
    `Hi! I'm interested in ${h.name} in ${h.province}. Can you tell me about coverage?`
  )

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-sky-100 transition-[color,background-color,border-color,box-shadow,opacity] p-5">
      {/* Badges */}
      <div className="flex items-center gap-2 flex-wrap mb-3">
        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-sky-50 text-navy-700 border border-sky-100">
          Premier
        </span>
        {isJCI && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
            <Award className="w-3 h-3" /> JCI
          </span>
        )}
        {h.costLevel && (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-slate-50 text-slate-600">
            {h.costLevel}
          </span>
        )}
        {h.overallScore && (
          <span className={`ml-auto inline-flex items-center px-2.5 py-1 rounded-full text-sm font-bold ${
            h.overallScore >= 9 ? "bg-navy-700 text-white" :
            h.overallScore >= 8 ? "bg-navy-600 text-white" :
            "bg-sky-100 text-navy-800"
          }`}>
            {h.overallScore}/10
          </span>
        )}
      </div>

      <h3 className="font-bold text-slate-900 text-lg leading-snug mb-0.5">{h.name}</h3>
      {h.nameTh && <p className="text-sm text-slate-400 mb-2">{h.nameTh}</p>}

      <div className="flex items-center gap-3 text-sm text-slate-500 mb-3">
        {h.googleRating && (
          <span className="inline-flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className="font-medium text-slate-700">{h.googleRating.toFixed(1)}</span>
            {h.googleReviews && <span className="text-slate-400">({h.googleReviews.toLocaleString()})</span>}
          </span>
        )}
        {h.networkGroup && <span className="text-slate-300">·</span>}
        {h.networkGroup && <span>{h.networkGroup}</span>}
      </div>

      {/* Score bars */}
      {h.medicalQuality && (
        <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 mb-3">
          <ScoreBar label="Medical Quality" value={h.medicalQuality} />
          <ScoreBar label="Intl Services" value={h.internationalServices} />
          <ScoreBar label="Facilities" value={h.facilities} />
          <ScoreBar label="English Staff" value={h.englishStaff} />
        </div>
      )}

      {/* Specialties */}
      {h.specialties.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {h.specialties.slice(0, 5).map((s) => (
            <span key={s} className="px-2 py-0.5 bg-slate-50 border border-slate-200 rounded-full text-xs text-slate-600">
              {s}
            </span>
          ))}
        </div>
      )}

      <div className="mb-3">
        <ClaimRights h={h} />
      </div>

      {h.networkNote && (
        <p className="text-xs text-amber-700 bg-amber-50 border border-amber-100 rounded-lg px-3 py-2 mb-3">{h.networkNote}</p>
      )}

      {/* Summary */}
      {h.summary && (
        <p className="text-sm text-slate-600 mb-4 leading-relaxed line-clamp-3">{h.summary}</p>
      )}

      {/* Actions */}
      <div className="flex gap-2">
        <WhatsAppLink
          source="hospital_card"
          href={`https://wa.me/66611965363?text=${waText}`}
          className="flex-1 inline-flex items-center justify-center gap-2 bg-navy-700 hover:bg-navy-800 text-white text-sm font-semibold py-2.5 px-4 rounded-xl transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          Ask our team
        </WhatsAppLink>
        {h.mapsUrl && (
          <a href={h.mapsUrl} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-3 border border-slate-200 hover:border-sky-200 text-slate-500 hover:text-navy-700 rounded-xl transition-colors">
            <MapPin className="w-4 h-4" />
          </a>
        )}
        {h.website && (
          <a href={h.website} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-3 border border-slate-200 hover:border-sky-200 text-slate-500 hover:text-navy-700 rounded-xl transition-colors">
            <ExternalLink className="w-4 h-4" />
          </a>
        )}
      </div>
    </div>
  )
}

// ─── Standard row ─────────────────────────────────────────────────────────────
function StandardRow({ h }: { h: Hospital }) {
  return (
    <div className="flex items-center gap-3 py-3 border-b border-slate-100 last:border-0">
      <div className="flex-1 min-w-0">
        <p className="font-medium text-slate-800 text-sm">{h.name}</p>
        {h.nameTh && <p className="text-xs text-slate-400">{h.nameTh}</p>}
        {h.addressTh && <p className="text-xs text-slate-400">{h.addressTh}</p>}
        <div className="mt-1.5">
          <ClaimRights h={h} />
        </div>
        {h.networkNote && <p className="text-xs text-amber-700 mt-1">{h.networkNote}</p>}
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        {h.googleRating && (
          <span className="inline-flex items-center gap-0.5 text-xs">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            <span className="text-slate-600">{h.googleRating.toFixed(1)}</span>
          </span>
        )}
        {h.mapsUrl && (
          <a href={h.mapsUrl} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-navy-700 hover:text-navy-800 font-medium">
            <MapPin className="w-3 h-3" /> Map
          </a>
        )}
        {h.phone && (
          <a href={`tel:${h.phone.replace(/[^0-9+]/g, "")}`}
            className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-700">
            <Phone className="w-3 h-3" />
          </a>
        )}
      </div>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default async function ProvincePage({
  params,
}: {
  params: Promise<{ province: string }>
}) {
  const { province: slug } = await params
  const province = slugToProvince(slug)
  if (!province) notFound()

  const hs = hospitalsByProvince(province)
  const premier = hs.filter((h) => h.tier === "Premier").sort((a, b) => (b.overallScore ?? 0) - (a.overallScore ?? 0))
  const standard = hs.filter((h) => h.tier === "Standard").sort((a, b) => (b.googleRating ?? 0) - (a.googleRating ?? 0))

  // Related provinces (top 5 by Premier count, excluding current)
  const relatedProvinces = [...new Set(hospitals.map((h) => h.province))]
    .filter((p) => p !== province)
    .map((p) => ({
      name: p,
      slug: provinceToSlug(p),
      premier: hospitals.filter((h) => h.province === p && h.tier === "Premier").length,
      total: hospitals.filter((h) => h.province === p).length,
    }))
    .filter((p) => p.total > 0)
    .sort((a, b) => b.premier - a.premier || b.total - a.total)
    .slice(0, 6)

  const waText = encodeURIComponent(
    `Hi! I'm in ${province} and looking for health insurance. Can you help?`
  )

  const guide = guideFor(province)
  const nearby = nearbyCentres(province, hs)
  const faqs = provinceFaqs(province, hs)

  return (
    <>
      <ProvinceJsonLd province={province} hs={hs} />
      <FaqJsonLd faqs={faqs} />
      <Navbar />
      <main className="pt-16">
        {/* Hero */}
        <section className="bg-gradient-to-br from-navy-800 to-navy-950 text-white py-14">
          <div className="max-w-5xl mx-auto px-4">
            <Link
              href="/hospitals"
              className="inline-flex items-center gap-1 text-navy-300 hover:text-white text-sm mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> All hospitals
            </Link>
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="w-5 h-5 text-sky-300" />
              <span className="text-navy-300 text-sm font-medium">Thailand</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: "#fff" }}>
              {guide?.search?.heading ?? `Hospitals in ${province}`}
            </h1>
            <p className="text-sky-100 text-lg mb-8 max-w-2xl">
              {guide?.search ? (
                fillCounts(guide.search.lead, hs)
              ) : (
                <>
                  {hs.length} Allianz Ayudhya network hospital{hs.length !== 1 ? "s" : ""} in {province}.
                  Each hospital shows what an individual health policy can use there: direct billing, direct billing with conditions, or pay first and claim back.
                </>
              )}
            </p>
            <p className="text-navy-300 text-sm -mt-5 mb-8">
              Hospitals and claim rights checked on Allianz Ayudhya&apos;s own hospital search on {NETWORK_LIST_DATE_LABEL}, with conditions from its hospital list of 1 December 2026. Always confirm with the hospital before admission.
            </p>
            {/* Stats */}
            <div className="flex flex-wrap gap-8">
              <div>
                <div className="text-3xl font-bold">{hs.length}</div>
                <div className="text-navy-300 text-sm">Total in-network</div>
              </div>
              {premier.length > 0 && (
                <div>
                  <div className="text-3xl font-bold">{premier.length}</div>
                  <div className="text-navy-300 text-sm">Premier researched</div>
                </div>
              )}
              {premier.some(h => h.accreditation.includes("JCI")) && (
                <div>
                  <div className="text-3xl font-bold">{premier.filter(h => h.accreditation.includes("JCI")).length}</div>
                  <div className="text-navy-300 text-sm">JCI accredited</div>
                </div>
              )}
            </div>
          </div>
        </section>

        <div className="max-w-5xl mx-auto px-4 py-12">
          {/* Province guide */}
          {guide && (
            <section className="mb-14 grid gap-6 md:grid-cols-5">
              <div className="md:col-span-3">
                <div className="flex items-center gap-3 mb-4">
                  <Info className="w-5 h-5 text-sky-600" />
                  <h2 className="text-2xl font-bold text-slate-900">
                    Healthcare in {province} for foreigners
                  </h2>
                </div>
                <p className="text-slate-600 leading-relaxed mb-4">{guide.intro}</p>
                <div className="flex items-center gap-2 mb-2 mt-6">
                  <Stethoscope className="w-4 h-4 text-sky-600" />
                  <h3 className="font-semibold text-slate-900">What care is available locally</h3>
                </div>
                <p className="text-slate-600 leading-relaxed">{guide.care}</p>
              </div>
              <div className="md:col-span-2 bg-slate-50 rounded-2xl border border-slate-100 p-5 self-start">
                <h3 className="font-semibold text-slate-900 mb-3">
                  Practical tips for {province}
                </h3>
                <ul className="space-y-3">
                  {guide.tips.map((t) => (
                    <li key={t} className="flex gap-2 text-sm text-slate-600 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-sky-600 flex-shrink-0 mt-0.5" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* Premier hospitals */}
          {premier.length > 0 && (
            <section className="mb-14">
              <div className="flex items-center gap-3 mb-6">
                <Building2 className="w-5 h-5 text-sky-600" />
                <h2 className="text-2xl font-bold text-slate-900">
                  Premier Hospitals
                </h2>
                <span className="px-2.5 py-0.5 bg-sky-50 text-navy-700 text-sm font-semibold rounded-full">
                  {premier.length}
                </span>
              </div>
              <p className="text-slate-500 text-sm mb-6">
                Fully researched — quality scores, specialties, English staff ratings, and advisor notes.
              </p>
              <div className="grid gap-5 md:grid-cols-2">
                {premier.map((h) => <PremierCard key={h.id} h={h} />)}
              </div>
            </section>
          )}

          {/* Standard hospitals */}
          {standard.length > 0 && (
            <section className="mb-14">
              <div className="flex items-center gap-3 mb-4">
                <Building2 className="w-5 h-5 text-slate-400" />
                <h2 className="text-2xl font-bold text-slate-900">
                  Standard Hospitals
                </h2>
                <span className="px-2.5 py-0.5 bg-slate-100 text-slate-600 text-sm font-semibold rounded-full">
                  {standard.length}
                </span>
              </div>
              <p className="text-slate-500 text-sm mb-4">
                All in Allianz Ayudhya&apos;s hospital network, checked {NETWORK_LIST_DATE_LABEL}. Sorted by Google rating.
              </p>
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm px-5 py-2">
                {standard.map((h) => <StandardRow key={h.id} h={h} />)}
              </div>
            </section>
          )}

          {/* Nearby centres */}
          {nearby.length > 0 && (
            <section className="mb-14">
              <div className="flex items-center gap-3 mb-2">
                <Navigation className="w-5 h-5 text-sky-600" />
                <h2 className="text-2xl font-bold text-slate-900">
                  Nearest provinces with more hospital choice
                </h2>
              </div>
              <p className="text-slate-500 text-sm mb-5">
                Provinces near {province} that have researched Premier hospitals. Distances are approximate straight-line distances between hospital areas, not driving distances.
              </p>
              <div className="grid gap-3 md:grid-cols-3">
                {nearby.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/hospitals/${p.slug}`}
                    className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-sky-100 transition-[color,background-color,border-color,box-shadow,opacity] p-4"
                  >
                    <div className="font-semibold text-slate-900">{p.name}</div>
                    <div className="text-sm text-slate-500">
                      About {Math.max(10, Math.round(p.km / 10) * 10)} km · {p.total} hospital{p.total !== 1 ? "s" : ""}, {p.premier} Premier
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* FAQ */}
          {faqs.length > 0 && (
            <section className="mb-14">
              <div className="flex items-center gap-3 mb-4">
                <HelpCircle className="w-5 h-5 text-sky-600" />
                <h2 className="text-2xl font-bold text-slate-900">
                  Questions about hospitals in {province}
                </h2>
              </div>
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm divide-y divide-slate-100">
                {faqs.map((f) => (
                  <div key={f.q} className="p-5">
                    <h3 className="font-semibold text-slate-900 mb-2">{f.q}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{f.a}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* CTA */}
          <section className="bg-gradient-to-br from-navy-700 to-navy-800 rounded-2xl p-8 text-white text-center mb-12">
            <h2 className="text-2xl font-bold mb-3" style={{ color: "#fff" }}>
              Not sure which hospital is right for you?
            </h2>
            <p className="text-sky-100 mb-6 max-w-xl mx-auto">
              Our team can recommend the best hospital for your specific situation in {province} — and check direct billing with the hospital before you are admitted.
            </p>
            <WhatsAppLink
              source="hospital_province_cta"
              href={`https://wa.me/66611965363?text=${waText}`}
              className="inline-flex items-center gap-2 bg-white text-navy-800 font-semibold py-3 px-6 rounded-xl hover:bg-sky-50 transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              Ask our team on WhatsApp
            </WhatsAppLink>
          </section>

          {/* Related provinces */}
          {relatedProvinces.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-4">Other provinces</h2>
              <div className="flex flex-wrap gap-2">
                {relatedProvinces.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/hospitals/${p.slug}`}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 hover:border-sky-300 hover:text-navy-700 rounded-xl text-sm text-slate-600 transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    {p.name}
                    {p.premier > 0 && (
                      <span className="px-1.5 py-0.5 bg-sky-50 text-navy-700 text-xs rounded-full font-medium">
                        {p.premier} Premier
                      </span>
                    )}
                    <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
      <FloatingCTA />
    </>
  )
}
