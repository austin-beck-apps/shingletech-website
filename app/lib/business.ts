/**
 * Single source of truth for business info (NAP consistency matters for local SEO).
 * Update here and it propagates to every page, schema block, and footer.
 */

export const BUSINESS = {
  name: "ShingleTech",
  legalName: "Shingle Tech LLC",
  owner: "Nic Nappier",
  tagline: "Roofing Excellence Since 2013",
  phone: "(636) 221-7284",
  phoneHref: "tel:636-221-7284",
  phoneE164: "+16362217284",
  email: "nic@shingletech.com",
  emailHref: "mailto:nic@shingletech.com",
  url: "https://shingletech.com",
  founded: "2013",
  address: {
    street: "313 Franklin Ave",
    locality: "Union",
    region: "MO",
    postalCode: "63084",
    country: "US",
  },
  geo: {
    // Union, MO
    latitude: 38.4501,
    longitude: -91.0085,
  },
} as const;

export const YEARS_IN_BUSINESS = new Date().getFullYear() - Number(BUSINESS.founded);

/**
 * Trust signals verified against public sources (Google/BBB/Owens Corning
 * directory) — keep these accurate if anything changes.
 */
export const TRUST = {
  googleRating: "4.9",
  googleReviewCount: "180+",
  bbbRating: "A+",
  credentials: [
    "Owens Corning Preferred Contractor",
    "HAAG Certified Inspector",
    "BBB A+ Rating",
    "Washington Area Chamber of Commerce Member",
  ],
} as const;

// Town pages live in their own file; re-exported so existing imports keep working.
export { SERVICE_AREAS, type ServiceArea } from "./service-areas";

export const SERVICES = [
  {
    slug: "shingle-roofing",
    title: "Shingle Roofing",
    short: "Owens Corning asphalt shingle installation and replacement with expert craftsmanship.",
  },
  {
    slug: "metal-roofing",
    title: "Metal Roofing",
    short: "Standing seam and metal roofing systems built to last 50+ years.",
  },
  {
    slug: "roofing-repair-storm-damage",
    title: "Roof Repair & Storm Damage",
    short: "24/7 emergency response, leak repair, and insurance claim assistance.",
  },
  {
    slug: "siding-installation-repair",
    title: "Siding Installation & Repair",
    short: "Vinyl and fiber cement siding that protects and transforms your home.",
  },
  {
    slug: "commercial-roofing",
    title: "Commercial Roofing",
    short: "TPO, EPDM flat roofing systems and roof coatings for commercial buildings.",
  },
] as const;
