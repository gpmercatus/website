import {
  BarChart3,
  Code2,
  FileText,
  PenTool,
  Search,
  Share2,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export type ServiceFaq = { q: string; a: string };

export type Service = {
  slug: string;
  name: string;
  navLabel: string;
  icon: LucideIcon;
  /** Exact service description from gpmercatus.in. */
  tagline: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  features: { title: string; description: string }[];
  deliverables: string[];
  platforms: string[];
  steps: { title: string; description: string }[];
  faqs: ServiceFaq[];
};

/**
 * The seven services offered by GP Mercatus. Taglines for the original
 * six are quoted verbatim from gpmercatus.in; website development was
 * confirmed directly by the GP Mercatus team.
 */
export const SERVICES: Service[] = [
  {
    slug: "performance-marketing",
    name: "Performance Marketing",
    navLabel: "Performance Marketing",
    icon: TrendingUp,
    tagline: "Data-driven paid campaigns on Google, Meta, LinkedIn, and more — built to maximise ROI for any market.",
    seoTitle: "Performance Marketing Agency | Google, Meta & LinkedIn Ads — GP Mercatus",
    metaDescription:
      "Performance marketing agency running data-driven PPC campaigns on Google, Meta and LinkedIn — built to maximise ROI in any market. Senior-led, weekly reporting. Book a free consultation.",
    h1: "Performance Marketing",
    intro:
      "Data-driven paid campaigns on Google, Meta, LinkedIn and more — built to maximise ROI for any market. Every account is managed by senior strategists, with full visibility into where your budget goes and what it produces.",
    features: [
      { title: "Google advertising", description: "Search, display and video campaigns that reach buyers already looking for what you sell." },
      { title: "Meta advertising", description: "Facebook and Instagram campaigns matched to your audience and funnel stage." },
      { title: "LinkedIn advertising", description: "B2B campaigns that put your brand in front of decision-makers in your markets." },
      { title: "Full-funnel management", description: "From awareness to conversion, every stage of the customer journey managed with precision." },
      { title: "Conversion tracking", description: "Tracking and attribution set up properly before spend begins — results are measured, not guessed." },
      { title: "Weekly optimisation", description: "Budgets, audiences and creatives reviewed and refined every single week." },
    ],
    deliverables: [
      "Account & campaign setup",
      "Audience & market research",
      "Campaign strategy",
      "Ad copy & creative coordination",
      "Conversion tracking setup",
      "Budget management",
      "A/B testing",
      "Weekly performance reporting",
    ],
    platforms: ["Google Ads", "Meta Ads", "LinkedIn Ads", "GA4"],
    steps: [
      { title: "Audit & goals", description: "We review your current accounts, market and objectives before any budget is spent." },
      { title: "Tailored strategy", description: "A campaign plan adapted to your audience, industry and competitive landscape — not a template." },
      { title: "Launch & track", description: "Campaigns go live with conversion tracking and dashboards in place from day one." },
      { title: "Optimise weekly", description: "Every week you see where your budget went, what it produced and what we're improving next." },
    ],
    faqs: [
      { q: "Which advertising platforms do you manage?", a: "We run data-driven paid campaigns on Google, Meta, LinkedIn and more. Platforms are chosen based on where your audience actually is — in whichever market you operate." },
      { q: "How will I know what my budget is producing?", a: "You always know where your budget is going and what results it is producing — every week. Conversion tracking and dashboards are set up before campaigns launch." },
      { q: "Who will manage my account?", a: "Experienced senior strategists — not junior staff. Senior-led accounts are a core part of how GP Mercatus works." },
      { q: "Do you use ready-made campaign templates?", a: "No. We adapt strategy to your specific audience, industry and competitive landscape — never generic templates." },
    ],
  },
  {
    slug: "seo",
    name: "Search Engine Optimisation",
    navLabel: "SEO",
    icon: Search,
    tagline: "Technical SEO, content strategy, and link building that earns your brand lasting organic visibility worldwide.",
    seoTitle: "SEO Agency — SEO Services, Technical SEO & Link Building | GP Mercatus",
    metaDescription:
      "SEO agency delivering technical SEO, content strategy and link building that earns lasting organic visibility worldwide — measured in rankings, traffic and enquiries, not audit documents.",
    h1: "Search Engine Optimisation",
    intro:
      "Technical SEO, content strategy and link building that earns your brand lasting organic visibility worldwide — measured in traffic, rankings and enquiries rather than audit documents.",
    features: [
      { title: "Technical SEO", description: "Site health, crawlability, indexation and performance issues found and fixed at the root." },
      { title: "Content strategy", description: "SEO-led content mapped to what your ideal customers actually search for." },
      { title: "Link building", description: "Authority earned through quality links, building visibility that lasts." },
      { title: "On-page optimisation", description: "Pages, metadata and structure optimised for both users and search engines." },
      { title: "Worldwide visibility", description: "Organic strategies built for the markets and audiences you operate in." },
      { title: "Measurement & insights", description: "GA4 and custom dashboards tied to organic traffic, conversions and growth." },
    ],
    deliverables: [
      "SEO audit",
      "Keyword & market research",
      "Technical fixes roadmap",
      "On-page optimisation",
      "Content plan",
      "Link building",
      "Rank & traffic tracking",
      "Regular reporting",
    ],
    platforms: ["GA4", "Google Search Console", "Looker Studio"],
    steps: [
      { title: "Audit", description: "A full review of your site's technical health, content and competitive position." },
      { title: "Strategy", description: "A keyword and content plan tailored to your market — not copied from a playbook." },
      { title: "Implement", description: "Technical fixes, on-page optimisation, content and link building executed together." },
      { title: "Measure & compound", description: "Progress tracked in GA4 and dashboards, doubling down on what earns visibility." },
    ],
    faqs: [
      { q: "What does your SEO service include?", a: "Technical SEO, content strategy and link building that earns your brand lasting organic visibility worldwide." },
      { q: "Do you work with brands outside India?", a: "Yes — GP Mercatus is a global agency. SEO strategies are tailored to the market, audience and competitive landscape you operate in, wherever that is." },
      { q: "How do you report SEO progress?", a: "Through GA4, conversion tracking and custom dashboards — actionable insights, so you know exactly what is working." },
      { q: "Is content part of your SEO work?", a: "Content strategy is core to our SEO service, and our content marketing team produces the SEO-led blogs, articles and branded content that support it." },
    ],
  },
  {
    slug: "website-development",
    name: "Website Development",
    navLabel: "Website Development",
    icon: Code2,
    tagline: "Simple business websites, dynamic web platforms, AI integrations, and custom dashboards — built to load fast and convert.",
    seoTitle: "Website Development Company in New Delhi, India | GP Mercatus",
    metaDescription:
      "Website development company in New Delhi, India — simple websites, dynamic web platforms, AI integrations and custom dashboards. SEO-ready, built to convert.",
    h1: "Website Development",
    intro:
      "From simple business websites to dynamic web platforms — with AI integrations and custom dashboards on top. Designed, built and launched by the same team that markets them, so every site ships SEO-ready, fast-loading and built to convert.",
    features: [
      { title: "Simple & business websites", description: "Clean, fast marketing websites and landing pages that present your brand and turn visitors into enquiries." },
      { title: "Dynamic websites & web apps", description: "Content-managed, database-driven sites and web platforms you can update, extend and scale as you grow." },
      { title: "AI integration", description: "AI chatbots, assistants and AI-powered features integrated into new builds or your existing website." },
      { title: "Custom dashboards", description: "Admin panels and data dashboards that put your leads, sales and performance in one clear view." },
      { title: "SEO-ready builds", description: "Clean structure, fast load times and tracking wired in from day one — built by the team that runs SEO." },
      { title: "Designed to convert", description: "Layouts, copy and calls-to-action planned around turning visitors into customers — not just looking good." },
    ],
    deliverables: [
      "Website design & development",
      "Landing pages",
      "CMS setup",
      "AI chatbot & feature integration",
      "Custom dashboards & admin panels",
      "Mobile-responsive builds",
      "Analytics & tracking setup",
      "Ongoing updates & support",
    ],
    platforms: ["CMS platforms", "AI integrations", "Custom dashboards", "GA4"],
    steps: [
      { title: "Scope & plan", description: "We map your goals, pages, features and integrations before any design or code begins." },
      { title: "Design", description: "Layouts and visual direction designed around your brand — and what makes visitors act." },
      { title: "Build & integrate", description: "Development, CMS, AI features, dashboards and analytics tracking — built and wired together." },
      { title: "Launch & support", description: "Tested, launched and measured — with updates and improvements after go-live." },
    ],
    faqs: [
      { q: "What kinds of websites do you build?", a: "Everything from simple business and marketing websites to dynamic, content-managed web platforms — with AI-powered features and custom dashboards on top when you need them." },
      { q: "Can you add AI to my website?", a: "Yes — AI chatbots, assistants and AI-driven features can be integrated into a new build or added to your existing website." },
      { q: "Will my website be SEO-ready?", a: "Yes. Your site is built by the same team that runs SEO — clean structure, fast loading and analytics wired in from day one." },
      { q: "Do you build custom dashboards?", a: "Yes — custom dashboards and admin panels that bring your leads, sales and performance data into one clear view." },
      { q: "Do you also market the websites you build?", a: "That's the advantage of a full-service agency — the team that builds your website can also drive traffic to it through performance marketing, SEO, social media and content." },
    ],
  },
  {
    slug: "social-media-marketing",
    name: "Social Media Marketing",
    navLabel: "Social Media",
    icon: Share2,
    tagline: "Full-funnel social strategies across Instagram, Facebook, LinkedIn, X, and YouTube for global audiences.",
    seoTitle: "Social Media Marketing Agency | Instagram, Facebook & LinkedIn — GP Mercatus",
    metaDescription:
      "Social media marketing agency managing Instagram, Facebook, LinkedIn, X and YouTube end to end — full-funnel strategy, content and community management for global audiences.",
    h1: "Social Media Marketing",
    intro:
      "Full-funnel social strategies across Instagram, Facebook, LinkedIn, X and YouTube — built for global audiences and managed end to end, from planning to publishing to reporting.",
    features: [
      { title: "Channel strategy", description: "The right platforms and formats for your audience — not every platform for its own sake." },
      { title: "Content planning", description: "Calendars, formats and campaigns planned around your goals and seasons." },
      { title: "Community management", description: "Comments, messages and engagement handled in your brand's voice." },
      { title: "Organic & paid together", description: "Social content and paid campaigns working as one full-funnel system." },
      { title: "Creative direction", description: "Visual content designed to resonate with audiences in any market." },
      { title: "Performance reporting", description: "Growth, engagement and conversions reported clearly and regularly." },
    ],
    deliverables: [
      "Social media audit",
      "Channel strategy",
      "Content calendar",
      "Post design coordination",
      "Community management",
      "Campaign management",
      "Audience insights",
      "Performance reporting",
    ],
    platforms: ["Instagram", "Facebook", "LinkedIn", "X", "YouTube"],
    steps: [
      { title: "Audit & audience", description: "We map where your audience spends time and how competitors show up there." },
      { title: "Strategy & calendar", description: "A full-funnel plan per channel with a content calendar built around your goals." },
      { title: "Create & publish", description: "Content produced, scheduled and published consistently in your brand voice." },
      { title: "Engage & report", description: "Community managed daily, with clear reporting on growth and conversions." },
    ],
    faqs: [
      { q: "Which social platforms do you manage?", a: "Instagram, Facebook, LinkedIn, X and YouTube — with strategies built for global audiences." },
      { q: "What does full-funnel social mean?", a: "From awareness to conversion, we manage every stage of your customer journey — content and campaigns are planned for each step, not just posted." },
      { q: "Do you create the content too?", a: "Yes. Creative strategy, design and content production sit in-house at GP Mercatus, so social, creative and campaigns work as one." },
      { q: "Can you handle audiences in different markets?", a: "That's our core positioning — strategy tailored to your market, your audience and your goals, wherever you operate." },
    ],
  },
  {
    slug: "creative-strategy-design",
    name: "Creative Strategy & Design",
    navLabel: "Creative Strategy",
    icon: PenTool,
    tagline: "Brand identity, ad creatives, and visual content designed to resonate with audiences in any market.",
    seoTitle: "Creative Agency — Brand Identity & Ad Creative Design | GP Mercatus",
    metaDescription:
      "Creative agency for brand identity, ad creatives and visual content designed to resonate with audiences in any market — built to perform inside real campaigns, not just look good.",
    h1: "Creative Strategy & Design",
    intro:
      "Brand identity, ad creatives and visual content designed to resonate with audiences in any market — creative built to work inside your campaigns, not just look good in a folder.",
    features: [
      { title: "Brand identity", description: "Visual identity and brand language that carries consistently across every channel." },
      { title: "Ad creatives", description: "Static and video ad creative built for the campaigns and platforms it will run on." },
      { title: "Visual content", description: "Social visuals, campaign graphics and branded assets produced to a consistent standard." },
      { title: "Market-fit design", description: "Creative adapted to resonate with the specific audiences and markets you target." },
      { title: "Creative iteration", description: "Creatives refined based on how they actually perform in live campaigns." },
      { title: "Channel-ready delivery", description: "Every asset delivered in the right formats for each platform." },
    ],
    deliverables: [
      "Brand identity design",
      "Ad creative sets",
      "Social media visuals",
      "Campaign visuals",
      "Video & motion assets",
      "Design guidelines",
      "Creative iterations",
      "Channel-ready formats",
    ],
    platforms: ["Meta Ads", "Google Ads", "Instagram", "LinkedIn", "YouTube"],
    steps: [
      { title: "Discover", description: "We learn your brand, market and audience before opening a design tool." },
      { title: "Creative strategy", description: "A direction for identity and campaign creative rooted in what resonates in your market." },
      { title: "Design & produce", description: "Identity, ad creatives and visual content produced in consistent, channel-ready formats." },
      { title: "Test & refine", description: "Creative iterated against real campaign performance, not opinions." },
    ],
    faqs: [
      { q: "What creative work do you handle?", a: "Brand identity, ad creatives and visual content — designed to resonate with audiences in any market." },
      { q: "Will the creative fit my specific market?", a: "Yes. We adapt creative to your audience, industry and competitive landscape — the same way we adapt strategy. No generic templates." },
      { q: "Do creative and campaigns work together?", a: "Always. GP Mercatus is full-service, so creative strategy, performance campaigns, social and content are managed under one roof." },
    ],
  },
  {
    slug: "content-marketing",
    name: "Content Marketing",
    navLabel: "Content Marketing",
    icon: FileText,
    tagline: "SEO-led blogs, articles, videos, and branded content that attract and convert your ideal customers.",
    seoTitle: "Content Marketing Agency | SEO Blogs, Articles & Video — GP Mercatus",
    metaDescription:
      "Content marketing agency producing SEO-led blogs, articles, videos and branded content that attract and convert your ideal customers — planned around real search demand.",
    h1: "Content Marketing",
    intro:
      "SEO-led blogs, articles, videos and branded content that attract and convert your ideal customers — planned around real search demand and your customer journey.",
    features: [
      { title: "SEO-led articles & blogs", description: "Written content mapped to what your ideal customers search for." },
      { title: "Video content", description: "Video planned and produced as part of the content strategy, not as an afterthought." },
      { title: "Branded content", description: "Content that builds your brand while it earns attention and trust." },
      { title: "Content strategy", description: "A calendar and content mix built around your goals and funnel stages." },
      { title: "Built to convert", description: "Every piece is written to attract and convert — not just to fill a calendar." },
      { title: "Distribution", description: "Content published and promoted across the channels where your audience is." },
    ],
    deliverables: [
      "Content strategy",
      "Editorial calendar",
      "SEO-led articles & blogs",
      "Video content coordination",
      "Branded content",
      "Content optimisation",
      "Distribution plan",
      "Performance reporting",
    ],
    platforms: ["GA4", "Google Search Console", "YouTube", "LinkedIn"],
    steps: [
      { title: "Research", description: "We study your ideal customers, their questions and the content competing for them." },
      { title: "Strategy", description: "A content plan connecting search demand to your funnel — topics, formats, cadence." },
      { title: "Produce & publish", description: "Blogs, articles, videos and branded content produced and shipped consistently." },
      { title: "Measure & improve", description: "Performance tracked so the content mix keeps shifting toward what converts." },
    ],
    faqs: [
      { q: "What content formats do you produce?", a: "SEO-led blogs, articles, videos and branded content — chosen per audience and goal." },
      { q: "How does content connect to SEO?", a: "Our content is SEO-led by design: planned around what your ideal customers search for, supporting the technical SEO and link building work." },
      { q: "Who is the content aimed at?", a: "Your ideal customers. Content is built to attract and convert — not to fill a publishing quota." },
    ],
  },
  {
    slug: "web-analytics-reporting",
    name: "Web Analytics & Reporting",
    navLabel: "Analytics & Reporting",
    icon: BarChart3,
    tagline: "GA4 setup, custom dashboards, conversion tracking, and actionable insights — so you know exactly what is working.",
    seoTitle: "Web Analytics Services — GA4 Setup, Dashboards & Tracking | GP Mercatus",
    metaDescription:
      "GA4 setup, custom dashboards, conversion tracking and actionable insights — web analytics services by GP Mercatus, so you know exactly what is working and where your budget goes.",
    h1: "Web Analytics & Reporting",
    intro:
      "GA4 setup, custom dashboards, conversion tracking and actionable insights — so you know exactly what is working, exactly where your budget is going, every week.",
    features: [
      { title: "GA4 setup", description: "Google Analytics 4 configured properly — events, conversions and audiences included." },
      { title: "Conversion tracking", description: "Every enquiry, purchase and signup tracked back to the channel that produced it." },
      { title: "Custom dashboards", description: "Dashboards built around your KPIs, readable at a glance by non-analysts." },
      { title: "Actionable insights", description: "Not data dumps — clear findings with recommended next actions." },
      { title: "Weekly visibility", description: "You always know where your budget is going and what results it is producing — every week." },
      { title: "Cross-channel measurement", description: "Paid, organic, social and content measured in one consistent view." },
    ],
    deliverables: [
      "GA4 setup & configuration",
      "Conversion tracking",
      "Custom dashboards",
      "Attribution setup",
      "Tracking audits",
      "KPI definitions",
      "Insight reports",
      "Ongoing reporting",
    ],
    platforms: ["GA4", "Looker Studio", "Google Ads", "Meta Ads"],
    steps: [
      { title: "Audit tracking", description: "We review your current analytics and find what's missing, broken or double-counted." },
      { title: "Set up GA4", description: "Clean GA4 configuration with conversion tracking wired to your real business goals." },
      { title: "Build dashboards", description: "Custom dashboards that show performance in terms your team actually uses." },
      { title: "Report & advise", description: "Regular reporting with actionable insights — so decisions follow data." },
    ],
    faqs: [
      { q: "What does this service include?", a: "GA4 setup, custom dashboards, conversion tracking and actionable insights — so you know exactly what is working." },
      { q: "How often will I see reports?", a: "You always know where your budget is going and what results it is producing — every week." },
      { q: "Can you audit our existing setup?", a: "Yes — we review your current tracking and analytics, fix what's broken and configure GA4 and dashboards properly." },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
