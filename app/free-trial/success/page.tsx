import Link from "next/link";
import { buildMetadata } from "@/lib/seo/metadata";

/* Thank-you page: noIndex — it must never appear in search results, and
 * excluding it keeps conversion tracking clean. */
export const metadata = buildMetadata({
  title: "You're in — check your inbox",
  description: "Your Collections Cloud free trial request has been received.",
  path: "/free-trial/success",
  noIndex: true,
});

export default function FreeTrialSuccessPage() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <p aria-hidden="true" className="text-5xl">🎉</p>
      <h1 className="mt-4 text-3xl font-bold text-brand-900">
        Thanks — your free trial request is in
      </h1>
      <p className="mt-4 text-base leading-7 text-brand-800">
        Our team will email you within one working day to get your account set
        up and connect your accounting software. No card, no commitment.
      </p>
      <p className="mt-4 text-base leading-7 text-brand-800">
        In the meantime, see{" "}
        <Link href="/features" className="underline hover:text-brand-500">
          what the platform can do
        </Link>{" "}
        or read{" "}
        <Link href="/faqs" className="underline hover:text-brand-500">
          frequently asked questions
        </Link>
        .
      </p>
    </section>
  );
}
