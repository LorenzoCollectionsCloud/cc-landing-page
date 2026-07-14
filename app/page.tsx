import { JsonLd } from "@/components/seo/JsonLd";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { IntegrationsStrip } from "@/components/sections/IntegrationsStrip";
import { Testimonials } from "@/components/sections/Testimonials";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { ValueProps } from "@/components/sections/ValueProps";
import { VideoIntro } from "@/components/sections/VideoIntro";
import { testimonials } from "@/content/testimonials";
import { buildMetadata, siteUrl } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Collections Cloud | Debt Recovery & Credit Control Software",
  description:
    "Credit control and debt recovery software for UK SMEs. Automate invoice chasing, apply statutory fees correctly and escalate compliantly — start your 14-day free trial.",
  path: "/",
});

const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Collections Cloud",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: siteUrl,
  description:
    "Credit control and debt recovery software for UK SMEs: purpose-built CRM, automated credit control workflows, compliant documentation and legal escalation support.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "GBP",
    description: "14-day free trial",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    bestRating: "5",
    ratingCount: testimonials.length,
  },
  review: testimonials.map((t) => ({
    "@type": "Review",
    reviewRating: { "@type": "Rating", ratingValue: t.rating, bestRating: 5 },
    author: { "@type": "Person", name: t.author },
    reviewBody: t.quote,
  })),
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <ValueProps />
      <IntegrationsStrip />
      <VideoIntro />
      <FeatureGrid />
      <Testimonials />
      <FinalCta />
      <JsonLd data={softwareJsonLd} />
    </>
  );
}
