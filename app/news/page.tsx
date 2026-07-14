import Link from "next/link";
import { FreeTrialCta } from "@/components/cta/FreeTrialCta";
import { buildMetadata } from "@/lib/seo/metadata";

/* Reserved route: the blog/news section is intentionally NOT migrated yet.
 * This placeholder is noindexed and excluded from the sitemap. */
export const metadata = buildMetadata({
  title: "News",
  description: "Company news and industry insights from Collections Cloud.",
  path: "/news",
  noIndex: true,
});

export default function NewsPage() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <h1 className="text-3xl font-bold text-brand-900">
        News is on its way
      </h1>
      <p className="mt-4 text-base leading-7 text-brand-800">
        We&apos;re moving our news and insights over to the new site. In the
        meantime, explore{" "}
        <Link href="/why-collections-cloud" className="underline hover:text-brand-500">
          why UK SMEs choose Collections Cloud
        </Link>{" "}
        or see the{" "}
        <Link href="/features" className="underline hover:text-brand-500">
          platform features
        </Link>
        .
      </p>
      <div className="mt-8 flex justify-center">
        <FreeTrialCta />
      </div>
    </section>
  );
}
