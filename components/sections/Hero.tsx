import { FreeTrialCta } from "@/components/cta/FreeTrialCta";

/** Lightweight CSS mock of the platform dashboard — no image asset, no CLS. */
function DashboardMock() {
  const rows = [
    { name: "Acme Builders Ltd", amount: "£4,820", stage: "Reminder 2 sent", tone: "bg-brand-100 text-brand-800" },
    { name: "Harbour Foods", amount: "£1,265", stage: "Paid in full", tone: "bg-emerald-100 text-emerald-800" },
    { name: "TW Logistics", amount: "£9,340", stage: "LBA issued", tone: "bg-amber-100 text-amber-800" },
    { name: "Bryn Interiors", amount: "£730", stage: "Payment plan", tone: "bg-brand-100 text-brand-800" },
  ];
  return (
    <div aria-hidden="true" className="rounded-2xl border border-brand-100 bg-white p-6 shadow-xl">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-brand-900">Live cases</p>
        <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
          This week
        </span>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {[
          ["£16.2k", "Recovered"],
          ["12", "Active cases"],
          ["9.4 days", "Avg. to paid"],
        ].map(([v, l]) => (
          <div key={l} className="rounded-xl bg-brand-50 p-3">
            <p className="text-lg font-bold text-brand-900">{v}</p>
            <p className="text-xs text-brand-700">{l}</p>
          </div>
        ))}
      </div>
      <ul className="mt-4 divide-y divide-brand-50">
        {rows.map((r) => (
          <li key={r.name} className="flex items-center justify-between py-2.5">
            <div>
              <p className="text-sm font-medium text-brand-900">{r.name}</p>
              <p className="text-xs text-brand-700">{r.amount} outstanding</p>
            </div>
            <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${r.tone}`}>
              {r.stage}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Hero() {
  return (
    <section className="bg-gradient-to-b from-brand-50 to-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24 lg:px-8">
        <div>
          <h1 className="text-4xl font-bold leading-tight text-brand-900 sm:text-5xl">
            Credit Control &amp; Debt Recovery Software for UK SMEs
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-brand-800">
            Collections Cloud is far more than invoice chasing — it&apos;s your
            virtual accounts receivable team. A purpose-built CRM, automated
            credit control workflows, compliant documentation and legal
            escalation support, all in one platform.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <FreeTrialCta variant="hero" label="Start Your 14-Day Free Trial" />
          </div>
          <p className="mt-4 text-sm text-brand-700">
            No card required · Cancel anytime · GDPR &amp; ICO compliant
          </p>
        </div>
        <div className="hidden lg:block">
          <DashboardMock />
        </div>
      </div>
    </section>
  );
}
