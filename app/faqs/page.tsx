import { JsonLd } from "@/components/seo/JsonLd";
import { FinalCta } from "@/components/sections/FinalCta";
import { PageHero } from "@/components/sections/PageHero";
import { allFaqs, faqCategories } from "@/content/faqs";
import { breadcrumbsJsonLd, faqPageJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Credit Control & Debt Recovery FAQs",
  description:
    "Answers to common questions about Collections Cloud: pricing, Xero & QuickBooks integrations, automated invoice chasing, CCJs, enforcement, GDPR and more.",
  path: "/faqs",
});

export default function FaqsPage() {
  return (
    <>
      <PageHero
        title="Debt Recovery & Credit Control FAQs"
        intro="Everything you need to know about Collections Cloud — from pricing and integrations to legal escalation and support."
      />

      <section className="mx-auto max-w-4xl px-4 pb-16 sm:px-6 lg:px-8">
        <nav aria-label="FAQ topics" className="mb-10">
          <ul className="flex flex-wrap gap-2">
            {faqCategories.map((cat) => (
              <li key={cat.title}>
                <a
                  href={`#${cat.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                  className="inline-block rounded-full border border-brand-100 bg-brand-50 px-4 py-1.5 text-sm text-brand-800 hover:border-brand-500 hover:text-brand-500"
                >
                  {cat.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {faqCategories.map((cat) => (
          <section
            key={cat.title}
            id={cat.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
            className="mb-10 scroll-mt-24"
          >
            <h2 className="text-xl font-bold text-brand-900">{cat.title}</h2>
            <div className="mt-4 divide-y divide-brand-50 rounded-2xl border border-brand-100 bg-white">
              {cat.faqs.map((f) => (
                <details key={f.question} className="group p-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-medium text-brand-900 [&::-webkit-details-marker]:hidden">
                    {f.question}
                    <span
                      aria-hidden="true"
                      className="text-brand-500 transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-6 text-brand-800">
                    {f.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>
        ))}
      </section>

      <FinalCta
        heading="Still have questions?"
        body="The fastest way to see if Collections Cloud fits your business is to try it — free for 14 days, no card required."
      />
      <JsonLd data={faqPageJsonLd(allFaqs)} />
      <JsonLd data={breadcrumbsJsonLd([{ name: "FAQs", path: "/faqs" }])} />
    </>
  );
}
