"use client";

import Link from "next/link";
import { useEffect } from "react";

/**
 * Route-level 500 boundary. Next.js only passes a sanitised error object to
 * this component in production — no stack traces or internals reach the user.
 */
export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Digest is a hash Next.js prints alongside the real server-side error
    // log — enough to correlate without exposing details to the client.
    console.error("Page error boundary triggered", error.digest ?? "");
  }, [error]);

  return (
    <section className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-wide text-brand-500">
        500 — Something went wrong
      </p>
      <h1 className="mt-3 text-3xl font-bold text-brand-900">
        Sorry, that didn&apos;t work
      </h1>
      <p className="mt-4 text-base leading-7 text-brand-800">
        An unexpected error occurred on our side. Your data is safe — please
        try again, or head back to the{" "}
        <Link href="/" className="underline hover:text-brand-500">
          home page
        </Link>
        .
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <button
          type="button"
          onClick={reset}
          className="rounded-full bg-brand-500 px-6 py-3 font-medium text-white hover:bg-brand-600"
        >
          Try again
        </button>
      </div>
    </section>
  );
}
