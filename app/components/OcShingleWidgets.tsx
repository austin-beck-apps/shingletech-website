import Link from "next/link";
import { FaShieldAlt, FaCheckCircle, FaLayerGroup } from "react-icons/fa";
import OcWidget from "./OcWidget";

const frame = "rounded-xl overflow-hidden shadow-md border border-slate-200 bg-slate-50";

/**
 * Owens Corning contractor widgets for the shingle roofing page: color
 * explorer, color pairings, the Total Protection Roofing System, and the
 * warranty comparison tied to our Preferred Contractor status.
 */
export default function OcShingleWidgets() {
  return (
    <>
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Explore Owens Corning Duration<sup>®</sup> Colors
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Browse the TruDefinition<sup>®</sup> Duration<sup>®</sup> line — one of the most
              popular shingles we install — and see every color on a full house view.
            </p>
          </div>
          <OcWidget
            widget={{ kind: "shingle", shingle: "trudefinition-duration" }}
            title="Owens Corning shingle color explorer"
            className={frame}
          />

          <div className="text-center mt-16 mb-8">
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
              Not Sure What Goes Together?
            </h3>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Owens Corning&apos;s style boards pair each shingle color with siding, trim, and
              accent colors so you can see the whole look of your home before you choose.
            </p>
          </div>
          <OcWidget
            widget={{ kind: "design_and_inspire" }}
            title="Owens Corning shingle and color pairings"
            className={frame}
          />
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center bg-red-50 rounded-xl p-3 mb-4">
              <FaLayerGroup className="text-2xl text-red-600" aria-hidden />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              A Roof Is More Than Shingles
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              We install the Owens Corning<sup>®</sup> Total Protection Roofing System<sup>®</sup> —
              underlayment, leak barriers, starter strips, ventilation, and ridge caps engineered
              to work together. Here&apos;s what each layer does.
            </p>
          </div>
          <OcWidget
            widget={{ kind: "tprs" }}
            title="Owens Corning Total Protection Roofing System"
            className={`${frame} bg-white`}
          />
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center bg-red-50 rounded-xl p-3 mb-4">
              <FaShieldAlt className="text-2xl text-red-600" aria-hidden />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Compare Owens Corning Warranties
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Every Owens Corning roof comes with standard product coverage. As an{" "}
              <strong className="text-slate-800">Owens Corning Preferred Contractor</strong>, we can
              also register the extended System Protection and Preferred Protection warranties.
              Open each one below to see exactly what it covers.
            </p>
          </div>
          <OcWidget
            widget={{ kind: "warranty", standard: true, systemProtection: true, preferredProtection: true }}
            title="Owens Corning roofing warranty comparison"
            className={frame}
          />
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-3.5 rounded-lg font-bold transition-colors shadow-sm w-full sm:w-auto text-center"
            >
              Ask About Warranty Options
            </Link>
            <p className="text-sm text-slate-500 flex items-center gap-2">
              <FaCheckCircle className="text-red-600" aria-hidden />
              We&apos;ll tell you which coverage applies to your project, in writing.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
