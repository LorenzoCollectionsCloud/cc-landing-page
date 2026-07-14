/**
 * FAQs shown on /faqs AND embedded as FAQPage JSON-LD — the schema requires
 * the on-page text and the structured data to match, so both read from here.
 */
export type Faq = { question: string; answer: string };
export type FaqCategory = { title: string; faqs: Faq[] };

export const faqCategories: FaqCategory[] = [
  {
    title: "Platform overview",
    faqs: [
      {
        question: "What is Collections Cloud and how does it work?",
        answer:
          "Collections Cloud is an all-in-one credit control, collections, tracing and legal escalation platform for UK SMEs. It automates the full journey: invoice upload, tracing, automated chasing workflows, legal escalation, enforcement and payments.",
      },
      {
        question: "Who is Collections Cloud designed for?",
        answer:
          "UK sole traders, micro-businesses, SMEs, accountants and credit controllers — any organisation managing overdue invoices without a large dedicated credit team.",
      },
      {
        question: "How does it compare to a traditional debt recovery agency?",
        answer:
          "Collections Cloud is automation-first, self-service and transparent. You keep control of every case at a fraction of agency cost, with legal and enforcement routes built in for when they are needed.",
      },
      {
        question: "What automations does the system include?",
        answer:
          "Email, SMS and letter chasers; invoice-age triggers at 30, 60 and 90 days; automatic statutory interest and late-fee calculations; escalation triggers for tracing, CCJ filing and High Court enforcement uplift; and AI case analysis.",
      },
      {
        question: "How does the platform ensure compliance?",
        answer:
          "Automated legally compliant documents, GDPR-aligned data processing, CE-File integration for court filings and correct statutory fee handling at every step.",
      },
    ],
  },
  {
    title: "Pricing & billing",
    faqs: [
      {
        question: "How much does Collections Cloud cost?",
        answer:
          "Full SaaS licences run from £39 to £199 per month (ex-VAT), billed annually. The ENTERPRISE tier is custom-priced. See the pricing page for a full plan comparison.",
      },
      {
        question: "Is there a free trial?",
        answer:
          "Yes — a 14-day free trial with no card required. You can start it from any page on this site.",
      },
      {
        question: "Are discounts offered for longer contracts?",
        answer:
          "Yes: 15% off for 2-year contracts and 20% off for 3-year contracts.",
      },
      {
        question: "Can I cancel anytime?",
        answer: "Yes, at renewal of your contract term.",
      },
    ],
  },
  {
    title: "Getting started",
    faqs: [
      {
        question: "How do I sign up?",
        answer:
          "Start a free trial via the form on this website, or book a session with our team who will walk you through the platform.",
      },
      {
        question: "How long does onboarding take?",
        answer:
          "Typically 1–5 working days for standard setups, including users, templates, payment preferences and accounting system details.",
      },
      {
        question: "Do you offer training?",
        answer:
          "Yes — training is included, with optional specialist training available at extra cost.",
      },
    ],
  },
  {
    title: "Integrations",
    faqs: [
      {
        question: "Do you integrate with Xero or QuickBooks?",
        answer:
          "Yes. Collections Cloud connects directly with Xero and QuickBooks, syncing outstanding invoices and debtor data automatically — no manual exports or duplicate data entry. Sage and other leading accounting platforms are also supported.",
      },
      {
        question: "Can I import aged debt?",
        answer: "Yes — via CSV or Excel bulk upload, or PDF and manual entry.",
      },
    ],
  },
  {
    title: "Case management & automation",
    faqs: [
      {
        question: "What happens after I upload an invoice?",
        answer:
          "Workflow automation begins immediately: reminders are scheduled, tracing runs if needed, and cases escalate to legal routes only when your rules say so.",
      },
      {
        question: "Can it chase automatically at 30, 60 and 90 days?",
        answer:
          "Yes — triggers are based on invoice ageing and fully configurable, across email, SMS, letters and WhatsApp.",
      },
      {
        question: "Does the system add statutory interest?",
        answer:
          "Yes — statutory late-payment interest and compensation are calculated and added automatically.",
      },
      {
        question: "What tracing services do you offer?",
        answer:
          "Debtor address verification, business tracing and risk indicators, requested from any case's tracing tab.",
      },
    ],
  },
  {
    title: "Legal escalation & enforcement",
    faqs: [
      {
        question: "Do you handle CCJs?",
        answer:
          "Yes — full document generation with CE-File support, and the option to uplift a CCJ to High Court enforcement through our certified partners.",
      },
      {
        question: "What if a debtor disputes the debt?",
        answer:
          "The case is paused and the debtor is asked to provide evidence by email, keeping the process fair and compliant.",
      },
    ],
  },
  {
    title: "Security & support",
    faqs: [
      {
        question: "Is Collections Cloud GDPR compliant?",
        answer:
          "Yes. Data is processed in line with UK GDPR and stored on AWS-backed infrastructure. Collections Cloud is ICO-registered (reference C1726127).",
      },
      {
        question: "How do I contact support?",
        answer:
          "Email info@collectionscloud.org — support is included on every plan, with advanced and dedicated support on higher tiers.",
      },
    ],
  },
  {
    title: "For debtors",
    faqs: [
      {
        question: "Why have I received a message from Collections Cloud?",
        answer:
          "Your creditor uses Collections Cloud to manage invoice recovery. Payments go to your creditor, and you can raise questions or disputes directly through the links provided.",
      },
      {
        question: "I am vulnerable — what do I do?",
        answer:
          "Contact us with your case reference, email address and phone number and a human handler will take over your case personally.",
      },
    ],
  },
];

/** Flat list used for the FAQPage JSON-LD. */
export const allFaqs: Faq[] = faqCategories.flatMap((c) => c.faqs);
