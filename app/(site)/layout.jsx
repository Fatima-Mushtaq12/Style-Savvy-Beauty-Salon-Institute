import { salon } from "@/data/salon-data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyCTA from "@/components/StickyCTA";

// LocalBusiness structured data for Google visibility (public site only)
function jsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: salon.brand.name,
    description: salon.seo.description,
    image: salon.seo.ogImage,
    telephone: salon.contact.phone,
    ...(salon.contact.email ? { email: salon.contact.email } : {}),
    address: { "@type": "PostalAddress", streetAddress: salon.contact.address },
    priceRange: "$$",
    url: salon.seo?.siteUrl || "/",
    sameAs: [salon.social.instagram, salon.social.facebook, salon.social.tiktok].filter(Boolean),
    openingHours: salon.hours.map((h) => `${h.day} ${h.time}`),
    ...(salon.reviews?.rating
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: salon.reviews.rating,
            reviewCount: salon.reviews.count,
          },
        }
      : {}),
  };
}

export default function SiteLayout({ children }) {
  return (
    <>
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-espresso focus:px-4 focus:py-2 focus:text-bone"
      >
        Skip to content
      </a>
      <Navbar />
      <main>{children}</main>
      <Footer />
      <StickyCTA />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }}
      />
    </>
  );
}
