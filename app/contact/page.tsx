import { JsonLd } from "@/components/seo/JsonLd";
import { FinalCta } from "@/components/sections/FinalCta";
import { PageHero } from "@/components/sections/PageHero";
import { site } from "@/content/site";
import { breadcrumbsJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Contact Collections Cloud | Meet the Team",
  description:
    "Get in touch with Collections Cloud — the team behind the UK's credit control and debt recovery platform for SMEs. Email, phone and office details.",
  path: "/contact",
});

const team = [
  { name: "Steven Jones", role: "CEO | Co-Founder | Project Management", bio: "Specialist in public administration, enforcement and technology-led recovery, leading Collections Cloud into the next era of SME debt recovery." },
  { name: "Richard Tovell", role: "Chief Operations Officer", bio: "Expert in collections platforms, recovery operations and strategic consulting — delivering reliable, scalable, results-driven processes." },
  { name: "Javier Peña", role: "Technical Lead", bio: "Lead software engineer specialised in modern debt collection software, heading the engineering team behind the platform." },
  { name: "Maria Aurelia Rodriguez", role: "Operations & HR", bio: "Leader in HR management and technology-driven recovery, orchestrating teams and processes for maximum efficiency." },
  { name: "Pedro Catalini", role: "Growth & Marketing", bio: "Strategist in business growth and bilingual engagement, building connections across global markets." },
  { name: "Louis Jackson", role: "Commercial Director", bio: "Commercial leader and growth strategist with a track record in scaling businesses through partnerships and data-driven go-to-market execution." },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Collections Cloud"
        intro="Get in touch today and let's discuss how we can support your business with fast, transparent and effective debt recovery."
      />

      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-brand-100 bg-brand-50 p-8">
            <h2 className="text-xl font-bold text-brand-900">Company details</h2>
            <address className="mt-4 space-y-3 text-base not-italic leading-7 text-brand-800">
              <p>
                <strong>{site.legalName}</strong>
                <br />
                {site.address.street}
                <br />
                {site.address.locality}, {site.address.region},{" "}
                {site.address.postalCode}
              </p>
              <p>
                Email:{" "}
                <a href={`mailto:${site.email}`} className="font-medium text-brand-600 underline hover:text-brand-500">
                  {site.email}
                </a>
              </p>
              <p>
                Phone:{" "}
                <a href={`tel:${site.phoneInternational}`} className="font-medium text-brand-600 underline hover:text-brand-500">
                  {site.phone}
                </a>{" "}
                — Monday to Friday, 09:00–16:00
              </p>
            </address>
          </div>

          <div className="rounded-2xl border border-brand-100 bg-white p-8 shadow-sm">
            <h2 className="text-xl font-bold text-brand-900">
              Built by experts who understand your business
            </h2>
            <p className="mt-4 text-base leading-7 text-brand-800">
              In 2025, Steve Jones and Richard Tovell founded Collections Cloud
              with a simple mission: give SMEs the same powerful credit control
              tools as large corporations. Having spent their careers in the
              collections industry, they understood that for many businesses,
              late payments are the biggest barrier to growth.
            </p>
            <p className="mt-3 text-base leading-7 text-brand-800">
              Collections Cloud is the result — a platform that connects with
              your accounting system to manage everything from automated
              chasers to payment tracking. We handle the hard part of
              collections, so you don&apos;t have to.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-brand-900">Meet the team</h2>
        <p className="mt-2 text-base text-brand-800">
          Experts in ethical debt recovery and FCA compliance.
        </p>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((m) => (
            <li key={m.name} className="rounded-2xl border border-brand-100 bg-brand-50 p-6">
              <h3 className="font-semibold text-brand-900">{m.name}</h3>
              <p className="mt-0.5 text-sm font-medium text-brand-500">{m.role}</p>
              <p className="mt-3 text-sm leading-6 text-brand-800">{m.bio}</p>
            </li>
          ))}
        </ul>
      </section>

      <FinalCta
        heading="The fastest way to reach us? Start your trial"
        body="Begin your 14-day free trial and a member of the team will personally help you get set up."
      />
      <JsonLd data={breadcrumbsJsonLd([{ name: "Contact", path: "/contact" }])} />
    </>
  );
}
