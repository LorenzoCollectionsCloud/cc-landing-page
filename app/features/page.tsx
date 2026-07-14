import { JsonLd } from "@/components/seo/JsonLd";
import { FinalCta } from "@/components/sections/FinalCta";
import { IntegrationsStrip } from "@/components/sections/IntegrationsStrip";
import { PageHero } from "@/components/sections/PageHero";
import { breadcrumbsJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Debt Recovery Software Features & AI Tools",
  description:
    "Six powerful debt recovery software features for UK SMEs: instalment plans, automated workflows, case tracking, compliant templates, credit reporting and tracing — plus AI tools.",
  path: "/features",
});

const featureDetails = [
  {
    title: "Instalment plans",
    body: "Set up and track flexible payment plans so debtors can clear what they owe in manageable stages. You keep full visibility of every instalment, due date and balance — recovering unpaid invoices without writing them off.",
  },
  {
    title: "Automated workflow management",
    body: "Build automated credit control workflows that send reminders, emails and SMS at exactly the right moment. Overdue invoices chase themselves, your team saves hours of manual follow-up, and no account slips through the cracks.",
  },
  {
    title: "Case data tracking",
    body: "Keep every case, note, payment and communication in one organised place. A real-time view of your accounts receivable means you always know which debtors need attention and where each case stands.",
  },
  {
    title: "Documents, email & SMS templates",
    body: "Send professional, compliant letters and messages in seconds using ready-made templates for every stage of the debt recovery process — from first reminder to final notice.",
  },
  {
    title: "Credit reporting",
    body: "Run credit checks and ID verification to assess customer risk before you extend credit. Spot high-risk payers early, set sensible credit limits and reduce late payment from the start.",
  },
  {
    title: "Tracing services",
    body: "Locate missing debtors and verify their contact details so you can pursue commercial and B2B debt recovery with confidence, even when a customer has moved or gone quiet.",
  },
];

const aiTools = [
  {
    title: "AI-driven workflow recommendations",
    body: "The AI analyses debtor profiles in real time and suggests the most effective next action within your collection workflow — dynamic strategy adjustment, predictive success modelling and automated prioritisation.",
  },
  {
    title: "AI call agent (voice bot)",
    body: "A human-like collection agent that handles high-volume outbound calls, negotiates payments and resolves queries 24/7 — with natural language processing, intelligent debt negotiation and seamless handoff to a human agent.",
  },
];

const benefits = [
  { title: "Get paid faster", body: "Automated chasing shortens the time it takes to recover unpaid invoices, so money reaches your account sooner." },
  { title: "Save time on admin", body: "Templates, workflows and AI actions handle the repetitive work, freeing your team for the cases that matter most." },
  { title: "Reduce late payments", body: "Credit checks and ID verification help you spot risky payers early and set the right credit limits from day one." },
  { title: "Stay in control", body: "A single dashboard for every case, payment and integration keeps your accounts receivable fully visible." },
];

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        title="Debt Recovery Software Features for UK SMEs"
        intro="Everything you need to recover unpaid invoices, automate credit control and improve cash flow — including automatic statutory fees and interest collection — in one platform."
      />

      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featureDetails.map((f) => (
            <li key={f.title} className="rounded-2xl border border-brand-100 bg-brand-50 p-6">
              <h2 className="text-lg font-semibold text-brand-900">{f.title}</h2>
              <p className="mt-2 text-sm leading-6 text-brand-800">{f.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-brand-900">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-white">AI solutions</h2>
          <p className="mt-2 max-w-2xl text-base text-brand-100">
            Optimise your recovery strategy with specialised artificial
            intelligence models built for collections.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {aiTools.map((t) => (
              <div key={t.title} className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
                <h3 className="text-lg font-semibold text-white">{t.title}</h3>
                <p className="mt-2 text-sm leading-6 text-brand-100">{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <IntegrationsStrip heading="Connect the accounting and data tools you already use" />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-brand-900">
          Why UK SMEs choose these features
        </h2>
        <p className="mt-2 max-w-2xl text-base text-brand-800">
          It&apos;s not just about the tools — it&apos;s about getting paid.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => (
            <div key={b.title}>
              <h3 className="font-semibold text-brand-900">{b.title}</h3>
              <p className="mt-2 text-sm leading-6 text-brand-800">{b.body}</p>
            </div>
          ))}
        </div>
      </section>

      <FinalCta heading="Ready to automate your credit control?" />
      <JsonLd data={breadcrumbsJsonLd([{ name: "Features", path: "/features" }])} />
    </>
  );
}
