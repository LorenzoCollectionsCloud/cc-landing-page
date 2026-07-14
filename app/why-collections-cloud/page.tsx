import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { FinalCta } from "@/components/sections/FinalCta";
import { IntegrationsStrip } from "@/components/sections/IntegrationsStrip";
import { PageHero } from "@/components/sections/PageHero";
import { breadcrumbsJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Why Collections Cloud? Debt Recovery Built for Your Industry",
  description:
    "See how Collections Cloud helps construction firms, workshops, retailers and professional services recover unpaid invoices — with tracing, automated chasing and compliant escalation.",
  path: "/why-collections-cloud",
});

const industries = [
  {
    name: "Construction",
    body: "Long projects and subcontracting create staggered invoices. Collections Cloud automates reminders and prioritises high-risk accounts, reducing delays and improving project cash flow.",
  },
  {
    name: "Auto repair workshops",
    body: "Workshops deliver the work first and wait to be paid. Payment plans and automated follow-ups stop small unpaid invoices from becoming long-term debts.",
  },
  {
    name: "Retail & trade accounts",
    body: "Integration with your sales and accounting systems identifies delinquent trade customers quickly and applies the right recovery workflow — without damaging key commercial relationships.",
  },
  {
    name: "Professional services",
    body: "Law firms, consultancies and practices issue staged invoices. Clear reporting and professional reminders improve collection rates while protecting client relationships.",
  },
];

const situations = [
  {
    quote:
      "We delivered the goods three months ago, but now they've stopped answering our calls and moved out of their office. We don't even know where to send the legal notice.",
    who: "Operations Manager, Logistics",
    resolution:
      "Our UK tracing service tracks down the debtor's new address so legal notices are served correctly — the recovery process never stalls for a missing address.",
  },
  {
    quote:
      "I have dozens of small unpaid repair bills. I don't have time to chase every £200 debt individually, but together they are killing my month-end balance.",
    who: "Owner, Independent Garage",
    resolution:
      "Automated reminders and personalised SMS/email run for every stage of delinquency across all your cases at once — small debts get chased professionally without eating your time.",
  },
  {
    quote:
      "Some customers just don't pay. I spend hours calling and chasing invoices; I need a more efficient way to recover those payments.",
    who: "Workshop owner",
    resolution:
      "Collections Cloud automates the chasing, negotiates and records payment plans in-platform, prioritises customers by value and risk through your accounting integration, and keeps every step compliant — so you recover more invoices without losing customers.",
  },
];

export default function WhyPage() {
  return (
    <>
      <PageHero
        title="Why Collections Cloud?"
        intro="Discover why Collections Cloud makes a difference for businesses of every size and situation — from industry-specific needs to everyday collection challenges."
      />

      <section className="mx-auto max-w-7xl px-4 pb-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-brand-900">By industry</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {industries.map((i) => (
            <div key={i.name} className="rounded-2xl border border-brand-100 bg-brand-50 p-6">
              <h3 className="text-lg font-semibold text-brand-900">{i.name}</h3>
              <p className="mt-2 text-sm leading-6 text-brand-800">{i.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-brand-900">By situation</h2>
        <p className="mt-2 text-base text-brand-800">
          Real problems businesses bring to us — and how the platform resolves them.
        </p>
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {situations.map((s) => (
            <div key={s.who} className="flex flex-col rounded-2xl border border-brand-100 bg-white p-6 shadow-sm">
              <blockquote className="flex-1 text-sm italic leading-6 text-brand-800">
                “{s.quote}”
              </blockquote>
              <p className="mt-2 text-xs font-medium text-brand-700">— {s.who}</p>
              <div className="mt-4 rounded-xl bg-brand-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-500">
                  The Collections Cloud resolution
                </p>
                <p className="mt-2 text-sm leading-6 text-brand-800">{s.resolution}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-12 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-brand-900">
          Connects to the accounting tools you already use
        </h2>
        <p className="mt-4 text-base leading-7 text-brand-800">
          Collections Cloud fits seamlessly into your workflow through direct
          integration with QuickBooks, Xero and other accounting platforms.
          Sync outstanding invoices automatically and start recovering debt
          without manual data entry. See how each plan handles integrations on
          our <Link href="/pricing" className="underline hover:text-brand-500">debt recovery pricing plans</Link> page,
          or learn about UK late-payment rights in the{" "}
          <a
            href="https://www.gov.uk/late-commercial-payments-interest-debt-recovery"
            className="underline hover:text-brand-500"
            rel="noopener"
          >
            official UK Government guidance
          </a>
          .
        </p>
      </section>

      <IntegrationsStrip />
      <FinalCta heading="Take control: claim your cash flow" />
      <JsonLd
        data={breadcrumbsJsonLd([
          { name: "Why Collections Cloud?", path: "/why-collections-cloud" },
        ])}
      />
    </>
  );
}
