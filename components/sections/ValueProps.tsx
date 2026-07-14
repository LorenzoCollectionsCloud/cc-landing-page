const props = [
  {
    title: "Recover unpaid invoices faster — and keep more of what you're owed",
    body: "Automated debt recovery applies statutory late-payment fees and interest correctly, so you recover overdue invoices sooner at a fraction of the cost of traditional recovery routes. No wasted admin, no missed interest.",
  },
  {
    title: "Stay organised and in control of every case",
    body: "A purpose-built credit control CRM keeps every customer conversation, document and action in one place — full visibility, fewer mistakes, smoother handovers, and nothing falling through the cracks.",
  },
  {
    title: "Collections software that grows with your business",
    body: "No dedicated credit team? Collections Cloud gives you a simple, affordable way to chase late payments professionally — and as you scale, the platform scales with you, delivering big-team capability without the cost.",
  },
];

export function ValueProps() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-10 md:grid-cols-3">
        {props.map((p) => (
          <div key={p.title}>
            <h2 className="text-xl font-semibold leading-7 text-brand-900">
              {p.title}
            </h2>
            <p className="mt-3 text-base leading-7 text-brand-800">{p.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
