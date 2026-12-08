import type { Metadata } from "next";
import Link from "next/link";
import { FaMapMarkerAlt, FaArrowRight } from "react-icons/fa";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import CtaBand from "@/app/components/CtaBand";
import { AREA_REGIONS, SERVICE_AREAS } from "@/app/lib/service-areas";

export const metadata: Metadata = {
  title: "Franklin County, MO Roofing Contractor — Areas We Serve",
  description:
    "ShingleTech provides roofing, storm damage repair and siding across Franklin County, Missouri: Washington, Union, Pacific, St. Clair, Sullivan, New Haven, Gray Summit, Villa Ridge, Labadie, Gerald and more.",
  alternates: { canonical: "/service-areas" },
};

export default function ServiceAreasPage() {
  return (
    <>
      <Breadcrumbs
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Service Areas", href: "/service-areas" },
        ]}
      />

      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-red-950 text-white py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Roofing Across Franklin County</h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto">
            From the Missouri River towns to the hills along I-44, we&apos;re a local crew serving every
            corner of the county. When you call, you get neighbors, not a call center.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {AREA_REGIONS.map((region) => {
            const areas = SERVICE_AREAS.filter((a) => a.region === region.name);
            if (areas.length === 0) return null;
            return (
              <div key={region.name}>
                <h2 className="text-2xl font-bold text-slate-900">{region.name}</h2>
                <p className="text-slate-600 mb-5">{region.description}</p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {areas.map((area) => (
                    <Link
                      key={area.slug}
                      href={`/service-areas/${area.slug}`}
                      className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-lg border border-slate-100 transition-all"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <FaMapMarkerAlt className="text-red-600 text-lg" aria-hidden />
                        <h3 className="text-lg font-bold text-slate-900">
                          {area.city}, {area.state}
                        </h3>
                        <span className="ml-auto text-xs text-slate-500">{area.zips.join(", ")}</span>
                      </div>
                      <p className="text-slate-600 leading-relaxed mb-3 line-clamp-3">{area.blurb}</p>
                      {area.alsoServing?.length ? (
                        <p className="text-xs text-slate-500 mb-3">Also serving {area.alsoServing.join(", ")}</p>
                      ) : null}
                      <span className="inline-flex items-center gap-2 text-red-600 font-semibold group-hover:gap-3 transition-all">
                        Roofing in {area.city} <FaArrowRight className="text-sm" aria-hidden />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}

          <p className="text-center text-slate-600 text-lg">
            Don&apos;t see your town? If you&apos;re in or near Franklin County, we can almost certainly
            help.{" "}
            <Link href="/contact" className="text-red-600 font-semibold hover:text-red-700">
              Reach out
            </Link>{" "}
            and we&apos;ll let you know right away.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
