import { JsonLd } from "@/components/seo/JsonLd";
import { FinalCta } from "@/components/sections/FinalCta";
import { PageHero } from "@/components/sections/PageHero";
import { breadcrumbsJsonLd, faqPageJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "One-Off Debt Recovery Services — No Sign-Up Required",
  description:
    "Pay-as-you-go debt recovery for UK businesses: business credit reports (£15), tracing and address verification (£35) and one-off invoice collection — no subscription needed.",
  path: "/services",
});

const ENQUIRY_FORM_URL = "https://forms.cloud.microsoft/e/jMMKLrD27u";

const services = [
  {
    name: "Business credit reports",
    price: "£15 per report + VAT",
    body: "Understand what invoicing terms to give a business and assess their creditworthiness before you trade. A full credit report is emailed to you within one business day of payment.",
    action: { label: "Order a credit report", url: ENQUIRY_FORM_URL },
  },
  {
    name: "One-off invoice collection",
    price: "No win, no fee",
    body: "Our partner arranges collection on a single invoice for a fixed percentage on a no-win, no-fee basis. Submit the instruction and the partner confirms details by reply based on invoice value.",
    action: { label: "Submit an instruction", url: "https://apdservices.net/" },
  },
  {
    name: "Tracing & address verification",
    price: "£35 per request + VAT",
    body: "Find up-to-date contact information for an individual or business, or verify an address. ID is required — this service is provided for legitimate business reasons only.",
    action: { label: "Request a trace", url: ENQUIRY_FORM_URL },
  },
];

const steps = [
  "Choose the one-off service you need.",
  "Complete the short online form and pay securely (all prices ex-VAT; VAT added at checkout).",
  "Receive your credit report, tracing result or partner instruction — credit reports usually arrive within one business day.",
];

const serviceFaqs = [
  {
    question: "Do I need an account to use these services?",
    answer:
      "No. Our one-off debt recovery services are designed for businesses that don't want a subscription. You simply complete the relevant form and pay for the individual service you need.",
  },
  {
    question: "What's the difference between this and the full platform?",
    answer:
      "The full Collections Cloud platform gives you ongoing automated credit control and case management. One-off services let you buy a single credit report, tracing request or invoice collection without committing to a plan. If you need to recover invoices regularly, a free trial of the platform may suit you better.",
  },
  {
    question: "How quickly will I get my results?",
    answer:
      "Credit reports are usually emailed within one business day of payment. Tracing results and partner instructions are processed as quickly as possible.",
  },
  {
    question: "Can you help me recover unpaid invoices?",
    answer:
      "Yes. Submit a one-off invoice for commercial debt recovery through our partner, or use the full platform for ongoing recovery. Under UK late-payment legislation you can charge interest and recover costs on overdue commercial invoices.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="One-Off Debt Recovery Services — No Sign-Up Required"
        intro="Not ready for a subscription? Order a business credit report, submit a single invoice for collection or request a trace — pay as you go, no account needed."
      />

      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.name} className="flex flex-col rounded-2xl border border-brand-100 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-brand-900">{s.name}</h2>
              <p className="mt-1 text-sm font-medium text-brand-500">{s.price}</p>
              <p className="mt-3 flex-1 text-sm leading-6 text-brand-800">{s.body}</p>
              <a
                href={s.action.url}
                rel="noopener"
                className="mt-5 inline-flex items-center justify-center rounded-full border border-brand-500 px-5 py-2 text-sm font-medium text-brand-600 hover:bg-brand-50"
              >
                {s.action.label}
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-brand-50">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-brand-900">How it works</h2>
          <ol className="mt-6 space-y-3">
            {steps.map((s, i) => (
              <li key={s} className="flex items-start gap-4">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-500 text-sm font-bold text-white">
                  {i + 1}
                </span>
                <p className="pt-0.5 text-base text-brand-800">{s}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-brand-900">
          No-sign-up services FAQs
        </h2>
        <div className="mt-6 divide-y divide-brand-50 rounded-2xl border border-brand-100 bg-white">
          {serviceFaqs.map((f) => (
            <details key={f.question} className="group p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-medium text-brand-900 [&::-webkit-details-marker]:hidden">
                {f.question}
                <span aria-hidden="true" className="text-brand-500 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-6 text-brand-800">{f.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <FinalCta
        heading="Chasing late payments more than once in a while?"
        body="The full platform will save you time: automated credit control, case management and legal escalation in one place."
      />
      <JsonLd data={faqPageJsonLd(serviceFaqs)} />
      <JsonLd
        data={breadcrumbsJsonLd([
          { name: "On-Demand Services", path: "/services" },
        ])}
      />
    </>
  );
}
