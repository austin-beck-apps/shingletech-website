import type { Metadata } from "next";
import Link from "next/link";
import { FaPhone, FaCalendarCheck } from "react-icons/fa";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import { BUSINESS } from "@/app/lib/business";
import { ROOFMAMMOTH_KEY, roofMammothEmbedUrl } from "@/app/lib/integrations";

export const metadata: Metadata = {
  title: "Instant Roof Quote — Get Your Price Online in 60 Seconds",
  description:
    "Get an instant roof replacement estimate for your Union or Washington, MO home. Enter your address and see a satellite-measured price from ShingleTech in about a minute — free, no obligation.",
  alternates: { canonical: "/instant-quote" },
};

/**
 * On-domain home for the RoofMammoth estimator. Link the Google Business
 * Profile and Facebook here (not to app.roofmammoth.ai) so the traffic and
 * engagement land on shingletech.com.
 */
export default function InstantQuotePage() {
  return (
    <>
      <Breadcrumbs
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Instant Quote", href: "/instant-quote" },
        ]}
      />

      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-red-950 text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Get Your Instant Roof Quote</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Enter your address and we&apos;ll measure your roof from satellite imagery and show you an
            estimated price in about a minute — no phone call, no pressure.
          </p>
        </div>
      </section>

      <section className="py-12 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {ROOFMAMMOTH_KEY ? (
            <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
              <iframe
                src={roofMammothEmbedUrl()}
                title="ShingleTech instant roof quote calculator"
                className="w-full border-0 block"
                style={{ height: 820 }}
                loading="lazy"
              />
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 text-center text-slate-700">
              Our instant quote tool is coming soon. For a fast, free estimate, book a visit or give us a call.
            </div>
          )}

          <div className="mt-8 bg-white rounded-2xl border border-slate-100 shadow-sm p-7">
            <h2 className="text-xl font-bold text-slate-900 mb-2">Want an exact price?</h2>
            <p className="text-slate-600 mb-5">
              Instant quotes are a great starting point. For a firm, written price — including decking,
              ventilation, and any storm damage the satellite can&apos;t see — book a free on-site estimate.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/book"
                className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-bold transition-colors"
              >
                <FaCalendarCheck aria-hidden /> Book a Free Estimate
              </Link>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center justify-center gap-2 border-2 border-slate-200 hover:border-slate-300 text-slate-800 px-6 py-3 rounded-lg font-bold transition-colors"
              >
                <FaPhone className="text-red-600" aria-hidden /> {BUSINESS.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
