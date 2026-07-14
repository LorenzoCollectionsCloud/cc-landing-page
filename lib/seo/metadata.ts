import type { Metadata } from "next";

/** Absolute site origin, no trailing slash. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

type PageMeta = {
  title: string;
  description: string;
  /** Route path starting with "/" ("" or "/" for the home page). */
  path: string;
  /** Absolute or public-relative OG image; falls back to the site default. */
  ogImage?: string;
  noIndex?: boolean;
};

/**
 * Every page builds its metadata through this helper so canonical URLs,
 * Open Graph and Twitter cards stay consistent site-wide.
 */
export function buildMetadata({
  title,
  description,
  path,
  ogImage = "/images/og-logo.png",
  noIndex = false,
}: PageMeta): Metadata {
  const canonical = path === "/" || path === "" ? siteUrl : `${siteUrl}${path}`;
  const image = ogImage.startsWith("http") ? ogImage : `${siteUrl}${ogImage}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "Collections Cloud",
      locale: "en_GB",
      type: "website",
      images: [{ url: image }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}
