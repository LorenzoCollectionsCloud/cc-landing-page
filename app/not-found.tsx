import Link from "next/link";
import { FreeTrialCta } from "@/components/cta/FreeTrialCta";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-wide text-brand-500">
        404 — Page not found
      </p>
      <h1 className="mt-3 text-3xl font-bold text-brand-900">
        This page seems to have gone missing
      </h1>
      <p className="mt-4 text-base leading-7 text-brand-800">
        Unlike your unpaid invoices, we couldn&apos;t trace this one. Try the{" "}
        <Link href="/" className="underline hover:text-brand-500">
          home page
        </Link>
        , browse{" "}
        <Link href="/features" className="underline hover:text-brand-500">
          features
        </Link>{" "}
        or check{" "}
        <Link href="/pricing" className="underline hover:text-brand-500">
          pricing
        </Link>
        .
      </p>
      <div className="mt-8 flex justify-center">
        <FreeTrialCta />
      </div>
    </section>
  );
}
