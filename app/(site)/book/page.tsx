import type { Metadata } from "next";
import Link from "next/link";
import { FaCheckCircle, FaPhone } from "react-icons/fa";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import BookingWidget from "@/app/components/BookingWidget";
import { BUSINESS } from "@/app/lib/business";
import { normalizeSource } from "@/app/lib/booking-shared";
import { isBookingEnabled } from "@/app/lib/db";

export const metadata: Metadata = {
  title: "Book a Free Roof Estimate Online — Union & Washington, MO",
  description:
    "Schedule your free, no-obligation roof or siding estimate with ShingleTech online in under a minute. Serving Union, Washington, and surrounding Missouri communities.",
  alternates: { canonical: "/book" },
};

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ source?: string }>;
}) {
  const { source } = await searchParams;
  const enabled = isBookingEnabled();

  return (
    <>
      {/* Visitors here are already booking; RoofMammoth's floating quote button would only
          cover the time buttons on phones. Unmounts (and the button returns) on other pages. */}
      <style>{`[id^="roof-calc-float-"]{display:none !important}`}</style>
      <Breadcrumbs
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Book an Estimate", href: "/book" },
        ]}
      />

      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-red-950 text-white py-8 md:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-3 md:mb-4">Book Your Free Estimate</h1>
          <p className="text-base md:text-xl text-slate-300 max-w-2xl mx-auto">
            Pick a time that works for you — we&apos;ll come out, inspect your roof, and give you an
            honest, written estimate. No pressure, no obligation.
          </p>
        </div>
      </section>

      <section className="py-6 md:py-16 bg-slate-50">
        <div className="max-w-5xl mx-auto px-3 sm:px-6 lg:px-8">
          {/* grid-cols-1 (minmax(0,1fr)) keeps the scrolling day strip from widening the page on phones */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              {enabled ? (
                <BookingWidget source={normalizeSource(source)} />
              ) : (
                <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 md:p-10 text-center">
                  <p className="text-lg text-slate-700 mb-6">
                    Online booking is coming soon. In the meantime, give us a call or send a message
                    and we&apos;ll get you on the schedule.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                      href={BUSINESS.phoneHref}
                      className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-bold transition-colors"
                    >
                      <FaPhone aria-hidden /> {BUSINESS.phone}
                    </a>
                    <Link
                      href="/contact"
                      className="inline-flex items-center justify-center border-2 border-slate-200 hover:border-slate-300 text-slate-800 px-8 py-4 rounded-lg font-bold transition-colors"
                    >
                      Send Us a Message
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <aside className="space-y-6">
              <div className="bg-slate-900 text-white rounded-2xl p-7">
                <h2 className="text-lg font-bold mb-4">What to expect</h2>
                <ul className="space-y-3">
                  {[
                    "A visit from our local team",
                    "A thorough roof inspection with photos",
                    "Clear, written pricing — no surprises",
                    "Help with insurance claims if there's storm damage",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <FaCheckCircle className="text-red-500 mt-1 flex-shrink-0" aria-hidden />
                      <span className="text-slate-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-7">
                <h2 className="text-lg font-bold text-slate-900 mb-2">Emergency or active leak?</h2>
                <p className="text-slate-600 mb-4">Don&apos;t wait for an appointment — we answer 24/7.</p>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2 text-red-600 font-bold text-lg hover:text-red-700"
                >
                  <FaPhone aria-hidden /> {BUSINESS.phone}
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
