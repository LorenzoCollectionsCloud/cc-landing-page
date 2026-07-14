import { FreeTrialCta } from "@/components/cta/FreeTrialCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { FinalCta } from "@/components/sections/FinalCta";
import { PageHero } from "@/components/sections/PageHero";
import { comparison, plans } from "@/content/pricing";
import { breadcrumbsJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Debt Recovery Pricing Plans & Subscriptions",
  description:
    "Transparent debt recovery pricing for UK SMEs: plans from £39/month with CRM, automated credit control, tracing and legal escalation. Compare tiers and start a 14-day free trial.",
  path: "/pricing",
});

function CellValue({ value }: { value: boolean | string }) {
  if (value === true)
    return (
      <span aria-label="Included" className="font-bold text-brand-500">
        ✓
      </span>
    );
  if (value === false)
    return (
      <span aria-label="Not included" className="text-brand-200">
        —
      </span>
    );
  return <span>{value}</span>;
}

export default function PricingPage() {
  return (
    <>
      <PageHero
        title="Debt Recovery Pricing Plans & Subscriptions"
        intro="Invest only in effective recovery. Our pricing is fully transparent: no hidden fees, no surprises at renewal."
      />

      <section className="mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`flex flex-col rounded-2xl border p-6 ${
                p.highlight
                  ? "border-brand-500 bg-white shadow-lg ring-2 ring-brand-500"
                  : "border-brand-100 bg-white shadow-sm"
              }`}
            >
              <p className="text-xs font-medium uppercase tracking-wide text-brand-700">
                {p.level}
              </p>
              <h2 className="mt-1 text-xl font-bold text-brand-900">{p.name}</h2>
              <p className="mt-4">
                <span className="text-4xl font-bold text-brand-900">{p.price}</span>{" "}
                <span className="text-sm text-brand-700">{p.period}</span>
              </p>
              <p className="mt-4 flex-1 text-sm leading-6 text-brand-800">
                {p.description}
              </p>
              <FreeTrialCta variant="section" className="mt-6 w-full" />
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-brand-700">
          1-year minimum contract, billed annually. All prices ex-VAT (VAT added
          at checkout). Longer contracts unlock discounts: 15% off 2 years, 20%
          off 3 years.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-brand-900">
          Compare every feature
        </h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-brand-100">
          <table className="w-full min-w-[760px] border-collapse bg-white text-sm">
            <thead>
              <tr className="bg-brand-50 text-left">
                <th scope="col" className="p-4 font-semibold text-brand-900">
                  Feature
                </th>
                {plans.map((p) => (
                  <th
                    key={p.name}
                    scope="col"
                    className="p-4 text-center font-semibold text-brand-900"
                  >
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            {comparison.map((group) => (
              <tbody key={group.title}>
                <tr className="border-t border-brand-100 bg-brand-50/50">
                  <th
                    scope="colgroup"
                    colSpan={5}
                    className="p-3 text-left text-xs font-semibold uppercase tracking-wide text-brand-700"
                  >
                    {group.title}
                  </th>
                </tr>
                {group.rows.map((row) => (
                  <tr key={row.label} className="border-t border-brand-50">
                    <th scope="row" className="p-3 text-left font-normal text-brand-800">
                      {row.label}
                    </th>
                    {row.values.map((v, i) => (
                      <td key={i} className="p-3 text-center text-brand-800">
                        <CellValue value={v} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-16 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-brand-900">
          How to choose the right subscription tier
        </h2>
        <p className="mt-4 text-base leading-7 text-brand-800">
          Start by estimating how many live cases and users you expect each
          month. Smaller teams usually find everything they need in BASIC or
          PLUS, while businesses that depend on advanced accounting
          integrations, multi-user dashboards and higher data allowances tend
          to choose BUSINESS. High-volume operations needing custom
          integrations, AI-driven workflow automation and white-labelling are
          best served by ENTERPRISE, where pricing is tailored to your exact
          requirements.
        </p>
        <p className="mt-4 text-base leading-7 text-brand-800">
          Unsure which plan fits? Start the free trial and our team will
          recommend the most cost-effective option for your collections volume.
          For independent context on UK late-payment rights, see the{" "}
          <a
            href="https://www.gov.uk/late-commercial-payments-interest-debt-recovery"
            className="underline hover:text-brand-500"
            rel="noopener"
          >
            official UK Government guidance on late commercial payments
          </a>
          .
        </p>
      </section>

      <FinalCta
        heading="Try any plan free for 14 days"
        body="Full platform access, no card required. See exactly what your recovery workflow looks like before you commit."
      />
      <JsonLd data={breadcrumbsJsonLd([{ name: "Pricing", path: "/pricing" }])} />
    </>
  );
}
