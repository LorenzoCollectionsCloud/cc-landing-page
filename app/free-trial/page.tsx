import Image from "next/image";
import { Suspense } from "react";
import { FreeTrialForm } from "@/components/forms/FreeTrialForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbsJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Start Your 14-Day Free Trial",
  description:
    "Try Collections Cloud free for 14 days: automated credit control, compliant debt recovery and accounting integrations for UK SMEs. No card required.",
  path: "/free-trial",
});

const reassurance = [
  { title: "No card required", body: "Start without payment details; upgrade only if it works for you." },
  { title: "Set up in one working day", body: "Our team helps you connect your accounting software and import cases." },
  { title: "GDPR & ICO compliant", body: "Your data and your debtors' data are handled to UK regulatory standards." },
];

const badges = [
  { src: "/images/badges/gdpr.png", alt: "GDPR compliant", w: 44, h: 44 },
  { src: "/images/badges/ico.png", alt: "ICO registered", w: 77, h: 44 },
  { src: "/images/badges/iso.png", alt: "ISO certified", w: 50, h: 44 },
  { src: "/images/badges/pci-dss.png", alt: "PCI-DSS compliant", w: 114, h: 44 },
];

export default function FreeTrialPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-brand-50 to-white">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h1 className="text-3xl font-bold leading-tight text-brand-900 sm:text-4xl">
              Start recovering unpaid invoices today
            </h1>
            <p className="mt-4 text-lg leading-8 text-brand-800">
              Full access to the Collections Cloud platform for 14 days:
              automated chasing, compliant documents, tracing and legal
              escalation — built for UK SMEs.
            </p>
            <ul className="mt-8 space-y-5">
              {reassurance.map((r) => (
                <li key={r.title} className="flex gap-3">
                  <span aria-hidden="true" className="mt-1 font-bold text-brand-500">✓</span>
                  <div>
                    <p className="font-semibold text-brand-900">{r.title}</p>
                    <p className="text-sm leading-6 text-brand-800">{r.body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              {badges.map((b) => (
                <Image
                  key={b.src}
                  src={b.src}
                  alt={b.alt}
                  width={b.w}
                  height={b.h}
                  className="h-11 w-auto opacity-80"
                />
              ))}
            </div>
          </div>

          {/* useSearchParams (no-JS error banner) requires a Suspense boundary
              so the rest of the page stays statically rendered. */}
          <Suspense fallback={null}>
            <FreeTrialForm />
          </Suspense>
        </div>
      </section>
      <JsonLd
        data={breadcrumbsJsonLd([{ name: "Free Trial", path: "/free-trial" }])}
      />
    </>
  );
}
