import Image from "next/image";
import { features } from "@/content/features";

export function FeatureGrid() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-brand-900">
            Why Collections Cloud?
          </h2>
          <p className="mt-4 text-base leading-7 text-brand-800">
            Built for the realities small businesses face: designed to improve
            cash flow, not add complexity, and to work alongside the systems
            you already use.
          </p>
        </div>
        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <li
              key={f.title}
              className="rounded-2xl border border-brand-100 bg-brand-50 p-6"
            >
              <Image
                src={f.image.src}
                alt=""
                aria-hidden="true"
                width={f.image.width}
                height={f.image.height}
                className="h-32 w-auto"
              />
              <h3 className="mt-4 text-lg font-semibold text-brand-900">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-brand-800">
                {f.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
