export type Testimonial = {
  name: string;
  role: string;
  company: string;
  quote: string;
};

/** Client testimonials quoted verbatim from gpmercatus.in. */
export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Elevate D2C",
    role: "CEO",
    company: "",
    quote:
      "GP Mercatus completely redesigned our paid media strategy. Our ROAS tripled within 45 days and our cost per acquisition dropped by 38%. Exceptional team.",
  },
  {
    name: "Priya Verma",
    role: "Founder",
    company: "Luxe Living",
    quote:
      "The digital strategy consultation was eye-opening. They identified budget leakages we did not know existed and rebuilt our campaigns from the ground up.",
  },
  {
    name: "Siddharth M.",
    role: "Head of Growth",
    company: "FinTech Brand",
    quote:
      "Their understanding of performance marketing combined with creative strategy is unmatched. Best marketing investment our company has made.",
  },
];
