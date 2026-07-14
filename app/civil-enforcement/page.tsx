import { JsonLd } from "@/components/seo/JsonLd";
import { FinalCta } from "@/components/sections/FinalCta";
import { PageHero } from "@/components/sections/PageHero";
import { breadcrumbsJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Civil Enforcement Services for UK SMEs",
  description:
    "Fast, compliant, court-backed enforcement. Transfer a County Court Judgment to High Court enforcement through Collections Cloud's certified HCEO partners — from paper to payment.",
  path: "/civil-enforcement",
});

const highlights = [
  { title: "Faster results", body: "High Court enforcement powers enable quick recovery once judgment is transferred." },
  { title: "Fully compliant", body: "All actions carried out by Authorised High Court Enforcement Officers (HCEOs)." },
  { title: "Transparent tracking", body: "Stay informed at every step of the enforcement process via Collections Cloud." },
  { title: "Partner-integrated", body: "A seamless platform-to-partner workflow — no paperwork, no delays." },
];

const steps = [
  "County Court Judgment (CCJ) obtained",
  "Transfer to High Court (from Collections Cloud)",
  "High Court Writ issued",
  "Enforcement process started",
  "Funds recovered or goods taken into control",
];

const partners = [
  {
    name: "APD Civil Enforcement Services Ltd.",
    coverage: "England & Wales",
    quote: "Delivering ethical, efficient enforcement since 2004.",
    url: "https://apdservices.net/",
  },
  {
    name: "JTR Collections",
    coverage: "South East England",
    quote: "Let's find a way…",
    url: "https://www.jtrcollections.co.uk/",
  },
];

export default function CivilEnforcementPage() {
  return (
    <>
      <PageHero
        title="Civil Enforcement Services for UK SMEs"
        intro="Fast, compliant, court-backed enforcement. When a County Court Judgment is awarded, our civil enforcement partners take it from paper to payment — swiftly and professionally."
      />

      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h) => (
            <div key={h.title} className="rounded-2xl border border-brand-100 bg-brand-50 p-6">
              <h2 className="font-semibold text-brand-900">{h.title}</h2>
              <p className="mt-2 text-sm leading-6 text-brand-800">{h.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-brand-50">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-brand-900">
            How High Court enforcement works
          </h2>
          <ol className="mt-8 space-y-4">
            {steps.map((s, i) => (
              <li key={s} className="flex items-start gap-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-500 text-sm font-bold text-white">
                  {i + 1}
                </span>
                <p className="pt-1 text-base text-brand-800">{s}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-brand-700">
            Collections Cloud manages this process seamlessly, ensuring
            compliance and communication. All enforcement actions are handled
            under High Court authority per the Taking Control of Goods
            Regulations 2013.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-brand-900">
          Meet our civil enforcement partners
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {partners.map((p) => (
            <div key={p.name} className="rounded-2xl border border-brand-100 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-brand-900">{p.name}</h3>
              <p className="mt-1 text-sm text-brand-700">Coverage: {p.coverage}</p>
              <blockquote className="mt-3 text-sm italic text-brand-800">
                “{p.quote}”
              </blockquote>
              <a
                href={p.url}
                rel="noopener"
                className="mt-4 inline-block text-sm font-medium text-brand-500 underline hover:text-brand-600"
              >
                Visit partner site
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-14 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-brand-900">
          Seamless from platform to partner
        </h2>
        <p className="mt-4 text-base leading-7 text-brand-800">
          When your case reaches the enforcement stage, the system automates
          everything: it prepares and transfers documents, connecting your case
          to a certified High Court Enforcement partner in seconds. No
          paperwork, no delays — efficient, compliant enforcement at your
          fingertips.
        </p>
      </section>

      <FinalCta
        heading="Enforcement is built in — start upstream"
        body="The easiest enforcement case is the one your automated credit control resolved months earlier. Try the full platform free for 14 days."
      />
      <JsonLd
        data={breadcrumbsJsonLd([
          { name: "Civil Enforcement", path: "/civil-enforcement" },
        ])}
      />
    </>
  );
}
