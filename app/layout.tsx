import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { BUSINESS } from "./lib/business";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.url),
  title: {
    default: "ShingleTech | Roofing Contractor in Union & Washington, MO",
    template: "%s | ShingleTech",
  },
  description:
    "ShingleTech is a locally owned roofing and siding contractor in Union, MO, serving Washington and all of Franklin County. Shingle roofing, metal roofing, siding, storm damage repair & commercial roofing. Licensed, insured, 24/7 emergency service. Free estimates: (636) 221-7284.",
  keywords: [
    "roofing contractor Union MO",
    "roofing contractor Washington MO",
    "roofer near me",
    "roof replacement Union MO",
    "roof replacement Washington MO",
    "roof repair Franklin County",
    "shingle roofing",
    "metal roofing Missouri",
    "siding installation Washington MO",
    "storm damage roof repair",
    "commercial roofing",
    "Owens Corning shingles",
    "local roofing company",
  ],
  authors: [{ name: BUSINESS.name }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "ShingleTech | Roofing Contractor in Union & Washington, MO",
    description:
      "Locally owned roofing & siding contractor in Union, MO, serving Washington and surrounding communities since 2013. Licensed, insured, and available 24/7 for emergency service. Free estimates.",
    url: BUSINESS.url,
    siteName: BUSINESS.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/hero-bg.jpg",
        width: 1200,
        height: 630,
        alt: "ShingleTech roofing crew at work in Washington, MO",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ShingleTech | Roofing Contractor in Union & Washington, MO",
    description:
      "Locally owned roofing & siding contractor in Union, MO, serving Washington and surrounding communities since 2013. Free estimates: (636) 221-7284.",
    images: ["/hero-bg.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    "geo.region": "US-MO",
    "geo.placename": "Union, Missouri",
    "geo.position": `${BUSINESS.geo.latitude};${BUSINESS.geo.longitude}`,
    ICBM: `${BUSINESS.geo.latitude}, ${BUSINESS.geo.longitude}`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
