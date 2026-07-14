/**
 * Real customer testimonials from collectionscloud.org — quoted VERBATIM
 * (including informal spelling): these are genuine customer statements and
 * must not be edited for marketing polish.
 */
export type Testimonial = {
  quote: string;
  author: string;
  company?: string;
  rating: 5;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "We've been using Collections Cloud for our accounts receivable and debt recovery, and the results have been excellent. The platform makes the whole process simple and transparent from initiating cases to tracking progress and communication. Their team is highly professional, responsive, and has helped us recover overdue invoices that would have otherwise gone unresolved. As a construction company, cash flow is critical, and Collections Cloud has made a noticeable difference.",
    author: "Gavin Smith",
    company: "Gwynedd Construction",
    rating: 5,
  },
  {
    quote:
      "Professional, incredibly efficient, and very matter-of-fact, always gets the job done while meeting timescales, with regular advice and updates throughout.",
    author: "Ms Kate Mackian",
    company: "Commercial Landlord Client",
    rating: 5,
  },
  {
    quote:
      "Collections Cloud took care of my companies unpaid invoices quickly and very profesional, I would highly recommend.",
    author: "Mark Griffiths",
    rating: 5,
  },
  {
    quote:
      "Collections Cloud is, without question, one of the most ethical and legally compliant platforms I've ever worked with. The entire process is transparent, professional, and fully aligned with regulatory standards. It gives me peace of mind knowing I can manage overdue invoices responsibly and confidently, without involving traditional debt collectors.",
    author: "Sam Grant",
    company: "Grant Payne Financial Solutions",
    rating: 5,
  },
  {
    quote: "Very prompt and efficient service",
    author: "David Johnson",
    company: "Builders Merchant",
    rating: 5,
  },
];
