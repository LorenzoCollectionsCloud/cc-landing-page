/**
 * Company + site-wide constants. Single source of truth for anything that
 * appears in more than one place (footer, JSON-LD, contact page, metadata).
 */
export const site = {
  name: "Collections Cloud",
  legalName: "Collections Cloud LTD",
  tagline: "Credit Control & Debt Recovery Software for UK SMEs",
  email: "info@collectionscloud.org",
  phone: "01492 873615",
  phoneInternational: "+441492873615",
  openingHours: "Mo-Fr 09:00-16:00",
  address: {
    street: "Conwy Business Centre, Junction Way",
    locality: "Llandudno Junction",
    region: "Conwy",
    postalCode: "LL31 9XX",
    country: "GB",
  },
  companyNumber: "16361341",
  vatNumber: "502 9347 04",
  icoReference: "C1726127",
  /** Customer login for the actual SaaS platform (separate app). */
  platformUrl: "https://cc.collectionscloud.org/collections-cloud/home",
} as const;

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Why Collections Cloud?", href: "/why-collections-cloud" },
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "Civil Enforcement", href: "/civil-enforcement" },
  { label: "On-Demand Services", href: "/services" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: { heading: string; items: NavItem[] }[] = [
  {
    heading: "Product",
    items: [
      { label: "Why Collections Cloud?", href: "/why-collections-cloud" },
      { label: "Features & Integrations", href: "/features" },
      { label: "Pricing", href: "/pricing" },
      { label: "Free Trial", href: "/free-trial" },
    ],
  },
  {
    heading: "Services",
    items: [
      { label: "Civil Enforcement", href: "/civil-enforcement" },
      { label: "On-Demand Services", href: "/services" },
      { label: "FAQs", href: "/faqs" },
    ],
  },
  {
    heading: "Company",
    items: [
      { label: "Contact", href: "/contact" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Privacy & Cookies", href: "/privacy" },
    ],
  },
];
