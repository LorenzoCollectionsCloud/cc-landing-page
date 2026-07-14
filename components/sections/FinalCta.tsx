import { FreeTrialCta } from "@/components/cta/FreeTrialCta";

/**
 * Pre-footer conversion band. Placed on every page so the funnel always ends
 * at the Free Trial regardless of where the visitor landed.
 */
export function FinalCta({
  heading = "Ready to get paid faster?",
  body = "Join UK SMEs recovering unpaid invoices with compliant, legally backed credit control — set up in minutes.",
}: {
  heading?: string;
  body?: string;
}) {
  return (
    <section className="bg-brand-900">
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white">{heading}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-brand-100">
          {body}
        </p>
        <div className="mt-8 flex justify-center">
          <FreeTrialCta variant="hero" label="Start Your 14-Day Free Trial" />
        </div>
        <p className="mt-4 text-sm text-brand-200">
          No card required · Cancel anytime
        </p>
      </div>
    </section>
  );
}
