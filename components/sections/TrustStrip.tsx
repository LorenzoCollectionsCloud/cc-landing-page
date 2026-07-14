import Image from "next/image";

/** Awards + institutional backing shown right under the hero. */
export function TrustStrip() {
  return (
    <section aria-label="Awards and recognitions" className="border-y border-brand-100 bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-12 gap-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <Image
            src="/images/awards/wales-prestige.png"
            alt="Prestige Awards Wales 2026/27 winner — Business Automation Solutions"
            width={92}
            height={75}
            className="h-16 w-auto"
          />
          <p className="max-w-44 text-sm font-medium text-brand-800">
            Business Automation Solutions Award — Prestige Awards Wales
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Image
            src="/images/awards/innovate-uk.png"
            alt="Backed by Innovate UK"
            width={79}
            height={75}
            className="h-16 w-auto"
          />
          <p className="max-w-44 text-sm font-medium text-brand-800">
            Proudly backed by Innovate UK
          </p>
        </div>
      </div>
    </section>
  );
}
