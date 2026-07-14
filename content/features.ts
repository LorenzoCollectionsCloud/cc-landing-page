export type Feature = {
  title: string;
  description: string;
  image: { src: string; width: number; height: number };
};

/** The six platform pillars shown on the home page. */
export const features: Feature[] = [
  {
    title: "Fast & Simple",
    description:
      "Upload an invoice or a batch file straight from your accounting software and let automated workflows handle the chasing, reminders and escalation for you.",
    image: { src: "/images/features/fast-simple.png", width: 632, height: 395 },
  },
  {
    title: "Affordable & Transparent",
    description:
      "Clear licence fees with complete cost transparency and no surprise bills — debt recovery pricing that makes sense for small businesses.",
    image: { src: "/images/features/affordable.png", width: 632, height: 395 },
  },
  {
    title: "Legally Backed",
    description:
      "Court-compliant processes and documentation give you confidence at every step, with stress-free legal escalation when a case needs it.",
    image: { src: "/images/features/legally-backed.png", width: 632, height: 395 },
  },
  {
    title: "Built for SMEs",
    description:
      "Designed for small businesses that can't afford in-house legal teams or wasted admin time — big-team credit control without the big-team cost.",
    image: { src: "/images/features/built-for-smes.png", width: 632, height: 395 },
  },
  {
    title: "Inbuilt Credit Control",
    description:
      "Prevention beats cure: check customer risk before extending credit and make informed decisions that stop bad debt before it starts.",
    image: { src: "/images/features/credit-control.png", width: 632, height: 395 },
  },
  {
    title: "Real Results, Real Returns",
    description:
      "Time saved, statutory fees and interest recovered, payments sped up — your investment pays for itself.",
    image: { src: "/images/features/roi.png", width: 632, height: 395 },
  },
];
