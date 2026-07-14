export type Faq = { q: string; a: string };
export type FaqCategory = { category: string; items: Faq[] };

/**
 * FAQ answers grounded in the published content of gpmercatus.in —
 * services, positioning, reporting commitments and contact details.
 */
export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    category: "About GP Mercatus",
    items: [
      {
        q: "What does GP Mercatus do?",
        a: "GP Mercatus is a full-service digital marketing agency helping brands worldwide grow through performance advertising, SEO, social media, and creative strategy — tailored to your market, your audience, and your goals.",
      },
      {
        q: "What services do you offer?",
        a: "Seven core services: performance marketing, search engine optimisation, website development, social media marketing, creative strategy & design, content marketing, and web analytics & reporting.",
      },
      {
        q: "Is GP Mercatus part of a larger company?",
        a: "Yes — GP Mercatus is a unit of Admirable Group, based in New Delhi, India, working with clients worldwide.",
      },
      {
        q: "Do you work with businesses outside India?",
        a: "Yes. We help brands worldwide — from startups to enterprises — adapting strategy to each market, audience and competitive landscape.",
      },
    ],
  },
  {
    category: "Working Together",
    items: [
      {
        q: "Who will manage my account?",
        a: "Experienced senior strategists. Senior-led accounts are core to how we work — your campaigns are never handed off to junior staff.",
      },
      {
        q: "How do you report results?",
        a: "You always know where your budget is going and what results it is producing — every week. We set up GA4, conversion tracking and custom dashboards so reporting reflects reality.",
      },
      {
        q: "Do you use standard campaign templates?",
        a: "No. We adapt strategy to your specific audience, industry and competitive landscape — not generic templates.",
      },
      {
        q: "How do we start?",
        a: "Book a free digital strategy consultation — call +91 88004 26115, message us on WhatsApp, or send the contact form and the team will get back to you.",
      },
    ],
  },
  {
    category: "Services & Platforms",
    items: [
      {
        q: "Which advertising platforms do you manage?",
        a: "Data-driven paid campaigns on Google, Meta, LinkedIn and more — chosen based on where your audience is and what maximises ROI in your market.",
      },
      {
        q: "Which social platforms do you cover?",
        a: "Instagram, Facebook, LinkedIn, X and YouTube — with full-funnel strategies built for global audiences.",
      },
      {
        q: "What does your SEO service include?",
        a: "Technical SEO, content strategy and link building that earns your brand lasting organic visibility worldwide.",
      },
      {
        q: "Can you fix our analytics and tracking?",
        a: "Yes — GA4 setup, custom dashboards, conversion tracking and actionable insights are a dedicated service, so you know exactly what is working.",
      },
      {
        q: "Do you build websites?",
        a: "Yes — website development is a core service: simple business websites, dynamic web platforms, AI integrations and custom dashboards, all SEO-ready and built to convert.",
      },
    ],
  },
  {
    category: "Pricing & Results",
    items: [
      {
        q: "How much does digital marketing cost?",
        a: "There's no fixed price — cost depends on your market, goals, channels and how competitive your industry is. We scope every engagement around your monthly budget and the services you actually need, starting with a free digital strategy consultation so you know exactly what you're investing in before committing.",
      },
      {
        q: "How long does SEO take to show results?",
        a: "SEO compounds over months, not days — timelines depend on your market's competitiveness and your site's starting point. We track rankings, organic traffic and enquiries from day one, so you see real movement instead of waiting on a promise.",
      },
      {
        q: "What makes GP Mercatus different from other digital marketing agencies?",
        a: "Most agencies deliver reports. We deliver results — senior strategists on every account, weekly visibility into where your budget goes and what it produces, and strategy tailored to your market instead of generic templates.",
      },
    ],
  },
];

/** Short list for the homepage FAQ preview. */
export const HOME_FAQS: Faq[] = [
  FAQ_CATEGORIES[0].items[0],
  FAQ_CATEGORIES[3].items[0],
  FAQ_CATEGORIES[2].items[4],
  FAQ_CATEGORIES[1].items[0],
  FAQ_CATEGORIES[1].items[1],
  FAQ_CATEGORIES[3].items[2],
];
