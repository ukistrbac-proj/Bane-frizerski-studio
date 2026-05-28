import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { Services } from "@/components/site/Services";
import { WhyUs } from "@/components/site/WhyUs";
import { Testimonials } from "@/components/site/Testimonials";
import { Gallery } from "@/components/site/Gallery";
import { BookingHours } from "@/components/site/BookingHours";
import { Faq, faqs } from "@/components/site/Faq";
import { FinalCta } from "@/components/site/FinalCta";
import { Footer } from "@/components/site/Footer";
import { StickyMobileCta } from "@/components/site/StickyMobileCta";
import { site } from "@/lib/site-config";

const TITLE = `${site.name} — Frizerski studio u Beogradu | Muško i žensko šišanje`;
const DESC =
  "Beogradski muško–ženski frizerski studio. Klasično šišanje, brijanje britvom, oblikovanje brade i premium nega. Zakaži termin.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "keywords", content: "frizer Beograd, muški frizer Beograd, ženski frizer Beograd, brijanje britvom, oblikovanje brade, barber Beograd, najbolji frizer u Beogradu, frizerski salon Beograd, Studio Bane" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "sr_RS" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HairSalon",
          name: site.fullName,
          address: {
            "@type": "PostalAddress",
            addressLocality: site.city,
            addressCountry: "RS",
            streetAddress: site.address,
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: site.coords.lat,
            longitude: site.coords.lng,
          },
          url: "/",
          telephone: site.phone || undefined,
          priceRange: "$$",
          areaServed: site.city,
          openingHoursSpecification: site.hours
            .filter((h) => h.open && h.close)
            .map((h) => ({
              "@type": "OpeningHoursSpecification",
              dayOfWeek: {
                mon: "Monday", tue: "Tuesday", wed: "Wednesday",
                thu: "Thursday", fri: "Friday", sat: "Saturday", sun: "Sunday",
              }[h.key],
              opens: h.open,
              closes: h.close,
            })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative overflow-x-clip">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <WhyUs />
        <Testimonials />
        <Gallery />
        <BookingHours />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <StickyMobileCta />
    </div>
  );
}
