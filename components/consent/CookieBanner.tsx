"use client";

import Link from "next/link";
import { useState } from "react";
import { ACCEPT_ALL, REJECT_ALL, type ConsentCategories } from "@/lib/consent";
import { useConsent } from "./ConsentProvider";

const categories: {
  key: keyof ConsentCategories;
  label: string;
  description: string;
  locked?: boolean;
}[] = [
  {
    key: "functional",
    label: "Functional",
    locked: true,
    description:
      "Strictly necessary to provide a service you explicitly request — for example, remembering your cookie choices or submitting the free-trial form. Always active.",
  },
  {
    key: "preferences",
    label: "Preferences",
    description:
      "Stores choices you make (such as region or display options) that are not strictly necessary but improve your experience.",
  },
  {
    key: "statistics",
    label: "Statistics",
    description:
      "Helps us understand how visitors use the site through aggregated analytics, so we can improve content and performance.",
  },
  {
    key: "marketing",
    label: "Marketing",
    description:
      "Used to build interest profiles and measure advertising across websites. Only ever active with your explicit consent.",
  },
];

export function CookieBanner() {
  const { bannerOpen, consent, save } = useConsent();
  const [managing, setManaging] = useState(false);
  const [draft, setDraft] = useState<ConsentCategories>(
    consent?.categories ?? REJECT_ALL
  );

  if (!bannerOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-banner-heading"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-brand-100 bg-white p-4 shadow-[0_-4px_24px_rgba(11,19,32,0.12)] sm:p-6"
    >
      <div className="mx-auto max-w-4xl">
        <h2 id="cookie-banner-heading" className="text-base font-semibold text-brand-900">
          Manage consent
        </h2>
        <p className="mt-2 text-sm leading-6 text-brand-800">
          We use cookies to run this site and — only with your consent — to
          measure how it is used and to improve our marketing. You can accept
          all, reject all non-essential, or choose per category. Read more in
          our{" "}
          <Link href="/privacy" className="underline hover:text-brand-500">
            privacy &amp; cookie policy
          </Link>
          .
        </p>

        {managing && (
          <fieldset className="mt-4 grid gap-3 sm:grid-cols-2">
            <legend className="sr-only">Cookie categories</legend>
            {categories.map((cat) => (
              <label
                key={cat.key}
                className="flex items-start gap-3 rounded-lg border border-brand-100 bg-brand-50 p-3"
              >
                <input
                  type="checkbox"
                  className="mt-1 size-4 accent-brand-500"
                  checked={cat.locked ? true : Boolean(draft[cat.key])}
                  disabled={cat.locked}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, [cat.key]: e.target.checked }))
                  }
                />
                <span>
                  <span className="block text-sm font-medium text-brand-900">
                    {cat.label}
                    {cat.locked && (
                      <span className="ml-2 text-xs font-normal text-brand-700">
                        Always active
                      </span>
                    )}
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-brand-800">
                    {cat.description}
                  </span>
                </span>
              </label>
            ))}
          </fieldset>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => save(ACCEPT_ALL)}
            className="rounded-full bg-brand-500 px-5 py-2 text-sm font-medium text-white hover:bg-brand-600"
          >
            Accept all
          </button>
          <button
            type="button"
            onClick={() => save(REJECT_ALL)}
            className="rounded-full border border-brand-200 px-5 py-2 text-sm font-medium text-brand-800 hover:bg-brand-50"
          >
            Reject non-essential
          </button>
          {managing ? (
            <button
              type="button"
              onClick={() => save({ ...draft, functional: true })}
              className="rounded-full border border-brand-200 px-5 py-2 text-sm font-medium text-brand-800 hover:bg-brand-50"
            >
              Save preferences
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setManaging(true)}
              className="px-2 py-2 text-sm text-brand-700 underline hover:text-brand-500"
            >
              Manage preferences
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
