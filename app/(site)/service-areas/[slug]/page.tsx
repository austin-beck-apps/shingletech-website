import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaCheckCircle, FaMapMarkerAlt, FaRoute, FaFileSignature, FaEnvelopeOpenText } from "react-icons/fa";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import CtaBand from "@/app/components/CtaBand";
import FaqSection from "@/app/components/FaqSection";
import { BUSINESS, SERVICES } from "@/app/lib/business";
import { SERVICE_AREAS, getServiceArea, type ServiceArea } from "@/app/lib/service-areas";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICE_AREAS.map((area) => ({ slug: area.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const area = getServiceArea((await params).slug);
  if (!area) return {};
  return {
    title: `Roofer in ${area.city}, ${area.state} ${area.zips[0]} — Roof Replacement, Repair & Siding`,
    description: `Roofing contractor serving ${area.city}, ${area.state} (${area.zips.join(", ")}): roof replacement, storm damage repair, metal roofing and siding from a locally owned Franklin County company. Free estimates — ${BUSINESS.phone}.`,
    alternates: { canonical: `/service-areas/${area.slug}` },
  };
}

function permitAnswer(area: ServiceArea): string {
  if (area.kind === "city") {
    return `Inside ${area.city} city limits, building permits come from the City of ${area.city}; addresses outside the city limits in unincorporated Franklin County go through the county instead. If your project needs a permit, we'll tell you up front.`;
  }
  return `${area.city} is unincorporated, so there's no city permit office. When a project needs a permit, it goes through Franklin County, and we'll tell you up front if yours does.`;
}

function distanceText(area: ServiceArea): string {
  return area.milesFromOffice === 0 ? "Our office is in town" : `About ${area.milesFromOffice} miles from our office`;
}

export default async function ServiceAreaPage({ params }: PageProps) {
  const area = getServiceArea((await params).slug);
  if (!area) notFound();

  const nearby = area.nearby.map(getServiceArea).filter((a): a is ServiceArea => Boolean(a));
  const placeName = `${area.city}, ${area.state} ${area.zips[0]}`;

  const faqs = [
    ...area.faqs,
    {
      question: `Do you offer free roofing estimates in ${area.city}?`,
      answer: `Yes. Every estimate in ${area.city} is free with no obligation. We'll inspect your roof, explain what we find in plain language, and give you clear written pricing.`,
    },
    {
      question: `Do I need a permit for a new roof in ${area.city}?`,
      answer: permitAnswer(area),
    },
    {
      question: `What should I do after a storm damages my roof in ${area.city}?`,
      answer: `If water is coming in, call ${BUSINESS.phone}. We offer 24/7 emergency service and can tarp the roof to prevent more damage. Otherwise, book a free inspection, and we'll document any hail or wind damage with photos and tell you honestly whether an insurance claim makes sense.`,
    },
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Roofing contractor",
    name: `Roofing services in ${area.city}, ${area.state}`,
    url: `${BUSINESS.url}/service-areas/${area.slug}`,
    provider: { "@id": `${BUSINESS.url}/#business` },
    areaServed: {
      "@type": area.kind === "city" ? "City" : "Place",
      name: `${area.city}, ${area.state}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: area.city,
        addressRegion: area.state,
        postalCode: area.zips[0],
        addressCountry: "US",
      },
      containedInPlace: { "@type": "AdministrativeArea", name: "Franklin County, Missouri" },
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Roofing & siding services in ${area.city}`,
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, url: `${BUSINESS.url}/services/${s.slug}` },
      })),
    },
  };

  const facts = [
    { icon: FaEnvelopeOpenText, label: "ZIP code", value: area.zips.join(", ") },
    { icon: FaRoute, label: "Distance", value: distanceText(area) },
    {
      icon: FaFileSignature,
      label: "Permits",
      value: area.kind === "city" ? `City of ${area.city}` : "Franklin County",
    },
    { icon: FaMapMarkerAlt, label: "County", value: "Franklin County" },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Breadcrumbs
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Service Areas", href: "/service-areas" },
          { label: `${area.city}, ${area.state}`, href: `/service-areas/${area.slug}` },
        ]}
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-red-950 text-white py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-red-400 font-semibold mb-4">
              <FaMapMarkerAlt aria-hidden />
              <span>
                {area.city}, {area.state} · Franklin County
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold mb-5">
              Roofing Contractor in {area.city}, {area.state}
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-8 leading-relaxed">{area.blurb}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/book"
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg text-lg font-bold transition-colors shadow-lg text-center"
              >
                Book a Free Estimate
              </Link>
              <a
                href={BUSINESS.phoneHref}
                className="bg-white hover:bg-slate-100 text-slate-900 px-8 py-4 rounded-lg text-lg font-bold transition-colors shadow-lg text-center"
              >
                Call {BUSINESS.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quick facts */}
      <section className="bg-white border-b border-slate-100">
        <dl className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {facts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-start gap-3">
              <Icon className="text-red-600 text-xl mt-0.5 flex-shrink-0" aria-hidden />
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</dt>
                <dd className="font-semibold text-slate-900">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </section>

      {/* About the town */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-3">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-5">Roofing in {area.city}</h2>
            {area.about.map((p) => (
              <p key={p.slice(0, 40)} className="text-lg text-slate-700 leading-relaxed mb-5">
                {p}
              </p>
            ))}
            {area.countyNote && <p className="text-slate-600 italic mb-5">{area.countyNote}</p>}
            {(area.landmarks.length > 0 || area.alsoServing?.length) && (
              <p className="text-slate-600">
                Serving homes and businesses throughout {area.city}
                {area.landmarks.length > 0 && <>, near {listJoin(area.landmarks)}</>}
                {area.alsoServing?.length ? <>, plus nearby {listJoin(area.alsoServing)}</> : null}.
              </p>
            )}
          </div>
          <div className="lg:col-span-2">
            <div className="rounded-xl overflow-hidden border border-slate-200 shadow-sm aspect-[4/3] bg-slate-100">
              <iframe
                title={`Map of ${area.city}, ${area.state}`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(placeName)}&z=12&output=embed`}
                className="w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Local roofing notes */}
      <section className="py-12 md:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8 text-center">
            What We Look For on {area.city} Roofs
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {area.notes.map((note) => (
              <div key={note.title} className="bg-white rounded-xl p-7 border border-slate-100 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-2">{note.title}</h3>
                <p className="text-slate-600 leading-relaxed">{note.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 text-center mb-8">
            Roofing &amp; Siding Services in {area.city}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="bg-slate-50 rounded-xl p-7 hover:shadow-lg border border-slate-100 transition-all"
              >
                <h3 className="text-lg font-bold text-slate-900 mb-2">{s.title}</h3>
                <p className="text-slate-600 mb-3">{s.short}</p>
                <span className="text-red-600 font-semibold">Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FaqSection title={`Roofing Questions from ${area.city} Homeowners`} items={faqs} className="bg-slate-50" />

      {/* Nearby */}
      {nearby.length > 0 && (
        <section className="py-12 bg-white border-t border-slate-100">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-xl font-bold text-slate-900 mb-5">We also serve nearby</h2>
            <div className="flex flex-wrap justify-center gap-3">
              {nearby.map((n) => (
                <Link
                  key={n.slug}
                  href={`/service-areas/${n.slug}`}
                  className="bg-slate-50 px-5 py-2.5 rounded-lg border border-slate-200 text-slate-700 font-semibold hover:text-red-600 hover:border-red-200 transition-colors"
                >
                  Roofing in {n.city}
                </Link>
              ))}
              <Link
                href="/service-areas"
                className="bg-slate-900 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-slate-800 transition-colors"
              >
                All Franklin County areas →
              </Link>
            </div>
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 mt-10">
              {["Licensed & Insured", "Free Estimates", "24/7 Emergency Service", `Locally Owned Since ${BUSINESS.founded}`].map(
                (item) => (
                  <div key={item} className="flex items-center gap-2 text-slate-700 font-semibold">
                    <FaCheckCircle className="text-red-600" aria-hidden />
                    {item}
                  </div>
                )
              )}
            </div>
          </div>
        </section>
      )}

      <CtaBand
        title={`Need a Roofer in ${area.city}?`}
        subtitle="Get a free inspection and estimate from a local team your neighbors already trust."
      />
    </>
  );
}

function listJoin(items: string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}
