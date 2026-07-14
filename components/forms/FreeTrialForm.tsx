"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { ATTRIBUTION_KEY } from "@/components/analytics/UtmCapture";
import {
  leadSchema,
  toFieldErrors,
  type LeadFieldErrors,
} from "@/lib/validation/lead";

type Status = "idle" | "submitting";

/** Messages for the no-JS fallback (server redirects back with ?error=…). */
const QUERY_ERRORS: Record<string, string> = {
  validation:
    "Some details didn't validate. Please check the fields below and submit again.",
  rate: "Too many submissions from your network. Please wait an hour and try again.",
  server:
    "We couldn't save your request right now. Please try again in a moment.",
};

export function FreeTrialForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [fieldErrors, setFieldErrors] = useState<LeadFieldErrors>({});
  const [formError, setFormError] = useState<string | null>(
    QUERY_ERRORS[searchParams.get("error") ?? ""] ?? null
  );
  const [status, setStatus] = useState<Status>("idle");
  // Guards the double-click race: state updates are async, a ref is not.
  const inFlight = useRef(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (inFlight.current) return; // second click while a request is running
    setFormError(null);

    const form = e.currentTarget;
    const data = new FormData(form);
    const values = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      company: String(data.get("company") ?? ""),
    };

    // Client-side validation: instant, per-field, same schema as the server.
    const result = leadSchema.safeParse(values);
    if (!result.success) {
      setFieldErrors(toFieldErrors(result.error));
      return;
    }
    setFieldErrors({});

    let attribution: Record<string, string | undefined> = {};
    try {
      attribution = JSON.parse(sessionStorage.getItem(ATTRIBUTION_KEY) ?? "{}");
    } catch {
      /* attribution is optional */
    }

    inFlight.current = true;
    setStatus("submitting");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          website: String(data.get("website") ?? ""), // honeypot travels along
          ...attribution,
          sourcePath: attribution.sourcePath ?? window.location.pathname,
        }),
      });

      if (res.ok) {
        router.push("/free-trial/success");
        return; // keep the button disabled during navigation
      }

      // Typed error responses from the API — user input is never cleared.
      const body = await res.json().catch(() => ({}));
      if (res.status === 422 && body.fieldErrors) {
        setFieldErrors(body.fieldErrors);
      } else {
        setFormError(
          body.formError ??
            "Something went wrong on our side. Please try again in a moment."
        );
      }
    } catch {
      // Network failure: nothing reached the server (or the reply was lost).
      // The typed values stay in the inputs; the user just retries.
      setFormError(
        "We couldn't reach the server — please check your connection and press \"Start Your Free Trial\" again. Your details are still here."
      );
    } finally {
      inFlight.current = false;
      setStatus("idle");
    }
  }

  const inputClass = (hasError: boolean) =>
    `mt-1 w-full rounded-lg border bg-white px-4 py-3 text-brand-900 placeholder:text-brand-700/50 ${
      hasError ? "border-red-500" : "border-brand-200"
    }`;

  return (
    /* action/method make this form fully functional WITHOUT JavaScript: the
       route handler answers form posts with redirects. With JS, onSubmit
       intercepts and upgrades the experience. */
    <form
      method="POST"
      action="/api/leads"
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-brand-100 bg-white p-6 shadow-lg sm:p-8"
    >
      <h2 className="text-xl font-bold text-brand-900">
        Start your 14-day free trial
      </h2>
      <p className="mt-1 text-sm text-brand-700">
        No card required. We&apos;ll set you up within one working day.
      </p>

      {formError && (
        <div
          role="alert"
          className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800"
        >
          {formError}
        </div>
      )}

      <div className="mt-5 space-y-4">
        <div>
          <label htmlFor="lead-name" className="block text-sm font-medium text-brand-900">
            Full name
          </label>
          <input
            id="lead-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Jane Smith"
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "lead-name-error" : undefined}
            className={inputClass(Boolean(fieldErrors.name))}
          />
          {fieldErrors.name && (
            <p id="lead-name-error" role="alert" className="mt-1 text-sm text-red-700">
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="lead-email" className="block text-sm font-medium text-brand-900">
            Work email
          </label>
          <input
            id="lead-email"
            name="email"
            type="email"
            autoComplete="work email"
            required
            placeholder="jane@yourcompany.co.uk"
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "lead-email-error" : undefined}
            className={inputClass(Boolean(fieldErrors.email))}
          />
          {fieldErrors.email && (
            <p id="lead-email-error" role="alert" className="mt-1 text-sm text-red-700">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="lead-company" className="block text-sm font-medium text-brand-900">
            Company name
          </label>
          <input
            id="lead-company"
            name="company"
            type="text"
            autoComplete="organization"
            required
            placeholder="Your Company Ltd"
            aria-invalid={Boolean(fieldErrors.company)}
            aria-describedby={fieldErrors.company ? "lead-company-error" : undefined}
            className={inputClass(Boolean(fieldErrors.company))}
          />
          {fieldErrors.company && (
            <p id="lead-company-error" role="alert" className="mt-1 text-sm text-red-700">
              {fieldErrors.company}
            </p>
          )}
        </div>

        {/* Honeypot: invisible to humans (and to screen readers / keyboard),
            irresistible to naive bots. Filled value => silently discarded. */}
        <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
          <label htmlFor="lead-website">Website</label>
          <input
            id="lead-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-6 w-full rounded-full bg-brand-500 px-6 py-3 font-medium text-white transition-colors hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Start Your Free Trial"}
      </button>

      <p className="mt-4 text-xs leading-5 text-brand-700">
        We use these details only to set up your trial — see our{" "}
        <a href="/privacy" className="underline hover:text-brand-500">
          privacy policy
        </a>
        . No marketing emails unless you opt in.
      </p>
    </form>
  );
}
