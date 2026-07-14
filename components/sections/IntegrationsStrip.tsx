import Image from "next/image";
import { integrations } from "@/content/integrations";

export function IntegrationsStrip({
  heading = "We partner or integrate with the platforms you already use",
}: {
  heading?: string;
}) {
  return (
    <section className="bg-brand-50">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-semibold text-brand-900">
          {heading}
        </h2>
        <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
          {integrations.map((i) => (
            <li key={i.name} className="flex items-center">
              <Image
                src={i.src}
                alt={`${i.name} integration with Collections Cloud`}
                width={i.width}
                height={i.height}
                className="h-12 w-auto sm:h-14"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
