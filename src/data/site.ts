export const SITE_URL = "https://www.gpmercatus.in";

/**
 * Company facts sourced from gpmercatus.in and confirmed by the
 * GP Mercatus team — no invented claims.
 */
export const COMPANY = {
  name: "GP Mercatus",
  legalName: "GP Mercatus — a unit of Admirable Group",
  tagline: "Global Digital Marketing Agency",
  description:
    "A full-service digital marketing agency helping brands worldwide grow through performance advertising, SEO, social media, creative strategy, and website development — tailored to your market, your audience, and your goals.",
  phoneDisplay: "+91 88004 26115",
  phone: "+918800426115",
  email: "support@gpmercatus.in",
  whatsapp: "918800426115",
  addressLine: "New Delhi, India",
  serviceArea: "Serving clients worldwide",
} as const;

/** Builds a WhatsApp deep link with a prefilled message. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`;
}

export type Stat = { value: number; suffix: string; label: string; decimals?: number };

/** The two statistics published on gpmercatus.in. */
export const STATS: Stat[] = [
  { value: 200, suffix: "+", label: "Campaigns delivered" },
  { value: 4.5, suffix: "x", label: "Average ROAS", decimals: 1 },
];

/** Ad, social and analytics platforms named on gpmercatus.in. */
export const PLATFORMS: string[] = [
  "Google Ads",
  "Meta",
  "LinkedIn",
  "Instagram",
  "Facebook",
  "X",
  "YouTube",
  "GA4",
  "Looker Studio",
];

/** Differentiators quoted or paraphrased from gpmercatus.in. */
export const TRUST_POINTS: { title: string; description: string }[] = [
  {
    title: "Results, not reports",
    description:
      "Most agencies deliver reports. We deliver results — every campaign is built around measurable business outcomes, not vanity metrics.",
  },
  {
    title: "Tailored to your market",
    description:
      "We adapt strategy to your specific audience, industry and competitive landscape — never generic templates.",
  },
  {
    title: "Full-funnel precision",
    description:
      "From awareness to conversion, we manage every stage of your customer journey with precision.",
  },
  {
    title: "Senior-led accounts",
    description:
      "Your campaigns are managed by experienced senior strategists — not handed off to junior staff.",
  },
];

/** Weekly transparency commitment quoted from gpmercatus.in. */
export const WEEKLY_CLAIM =
  "You always know where your budget is going and what results it is producing — every week.";
