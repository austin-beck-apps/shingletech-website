import Script from "next/script";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import LocalBusinessSchema from "@/app/components/LocalBusinessSchema";
import ThirdPartyWidgets from "@/app/components/ThirdPartyWidgets";
import { isBookingEnabled } from "@/app/lib/db";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* One gtag.js load serves both the GA4 and Google Ads configs below. */}
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-K5FXENYCDB"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-K5FXENYCDB');
          gtag('config', 'AW-17928984102');
          gtag('config', 'AW-17928984102/EfjUCIWLivIbEKasmuVC', {
            'phone_conversion_number': '(636) 221-7284'
          });
        `}
      </Script>
      <LocalBusinessSchema />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:top-2 focus:left-2 focus:bg-white focus:text-slate-900 focus:px-4 focus:py-2 focus:rounded-lg focus:shadow-lg"
      >
        Skip to main content
      </a>
      <Header bookingEnabled={isBookingEnabled()} />
      <main id="main-content">{children}</main>
      <Footer />
      <ThirdPartyWidgets />
    </>
  );
}
