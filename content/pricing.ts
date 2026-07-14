export type Plan = {
  level: string;
  name: string;
  price: string;
  period: string;
  description: string;
  highlight?: boolean;
};

export const plans: Plan[] = [
  {
    level: "Level 1",
    name: "BASIC",
    price: "£39",
    period: "/ month",
    description:
      "Perfect for sole traders or startups managing a small number of overdue invoices.",
  },
  {
    level: "Level 2",
    name: "PLUS",
    price: "£99",
    period: "/ month",
    description:
      "Designed for growing businesses that require advanced insights and scalable operations.",
    highlight: true,
  },
  {
    level: "Level 3",
    name: "BUSINESS",
    price: "£199",
    period: "/ month",
    description:
      "A complete solution for small and medium enterprises with automation at scale.",
  },
  {
    level: "Level 4",
    name: "ENTERPRISE",
    price: "Custom",
    period: "contact sales",
    description:
      "Optimised for high-volume operations and seamless integration with enterprise systems.",
  },
];

/** Values per plan in order: BASIC, PLUS, BUSINESS, ENTERPRISE.
 *  true = included, false = not included, string = specific value. */
export type FeatureRow = { label: string; values: (boolean | string)[] };
export type FeatureGroup = { title: string; rows: FeatureRow[] };

export const comparison: FeatureGroup[] = [
  {
    title: "CRM",
    rows: [
      { label: "Access", values: [true, true, true, true] },
      { label: "Cases", values: ["Up to 5 live", "Up to 25 live", "Unlimited", "Unlimited"] },
      { label: "Users", values: ["1", "3", "10", "TBC"] },
    ],
  },
  {
    title: "Case management",
    rows: [
      { label: "Invoice upload and recovery workflow", values: [true, true, true, true] },
      { label: "Legally compliant document templates", values: [true, true, true, true] },
      { label: "Payment arrangement management", values: [true, true, true, true] },
      { label: "Payment tracking and management", values: [true, true, true, true] },
      { label: "Scripted call functionality", values: [true, true, true, true] },
      { label: "Enhanced analytics and dashboard reporting", values: [true, true, true, true] },
      { label: "AI Co-Pilot assistance", values: [true, true, true, true] },
      { label: "Multi-user management dashboard", values: [false, false, true, true] },
      { label: "AI case analysis", values: [false, false, false, true] },
      { label: "Advanced automation and AI-driven workflow models", values: [false, false, false, true] },
      { label: "Automation builder for custom workflows (trace–legal–payment)", values: [false, false, false, true] },
    ],
  },
  {
    title: "Communication",
    rows: [
      { label: "Emails", values: [true, true, true, true] },
      { label: "Letters (generated and/or printed locally)", values: [true, true, true, true] },
      { label: "Letters (hosted mailing service)", values: ["Agreed cost", "Agreed cost", "Agreed cost", "TBC"] },
      { label: "SMS", values: ["Agreed cost", "Agreed cost", "Unlimited in workflows", "TBC"] },
    ],
  },
  {
    title: "Integrations",
    rows: [
      { label: "Accounting software integration (basic, flat-file upload)", values: [false, true, true, true] },
      { label: "Accounting software integration (advanced, API)", values: [false, false, true, true] },
      { label: "Custom integrations", values: [false, false, false, "TBC"] },
    ],
  },
  {
    title: "Other services",
    rows: [
      { label: "Account management", values: ["N/A", "Basic support", "Advanced support", "Dedicated"] },
      { label: "Credit report (business)", values: [false, "10 / month", "25 / month", "TBC"] },
      { label: "Credit report (consumer)", values: [false, false, "5 / month", "TBC"] },
      { label: "Data allowance (records)", values: ["Up to 1,000", "Up to 5,000", "Up to 20,000", "TBC"] },
      { label: "Tracing", values: [false, "10 / month", "25 / month", "TBC"] },
      { label: "Legal escalation tools", values: ["Per-application cost", "Per-application cost", "Per-application cost", "Per-application cost"] },
      { label: "Support and knowledge hub", values: [true, true, true, true] },
      { label: "White-labelling of product", values: [false, false, false, "Yes"] },
    ],
  },
];
