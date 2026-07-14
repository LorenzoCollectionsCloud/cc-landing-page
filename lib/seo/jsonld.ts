import { siteUrl } from "./metadata";

/** BreadcrumbList for secondary pages. Home is always the first crumb. */
export function breadcrumbsJsonLd(
  items: { name: string; path: string }[]
): Record<string, unknown> {
  const crumbs = [{ name: "Home", path: "/" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: c.path === "/" ? siteUrl : `${siteUrl}${c.path}`,
    })),
  };
}

/** FAQPage schema — answers must be the same text visible on the page. */
export function faqPageJsonLd(
  faqs: { question: string; answer: string }[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}
