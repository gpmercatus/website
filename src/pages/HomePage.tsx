import { m, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, BadgeCheck, Globe2 } from "lucide-react";
import { Link } from "react-router-dom";

import { Aurora } from "@/components/site/Aurora";
import { CtaSection } from "@/components/site/CtaSection";
import { Hero3D } from "@/components/site/Hero3D";
import { Magnetic } from "@/components/site/Magnetic";
import { FaqList } from "@/components/site/FaqList";
import { LogoMarquee } from "@/components/site/LogoMarquee";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Seo } from "@/components/site/Seo";
import { ServiceCard } from "@/components/site/ServiceCard";
import { StatCounter } from "@/components/site/StatCounter";
import { TestimonialCard } from "@/components/site/TestimonialCard";
import { HOME_FAQS } from "@/data/faqs";
import { IMAGES } from "@/data/images";
import { SERVICES } from "@/data/services";
import { COMPANY, STATS, TRUST_POINTS, WEEKLY_CLAIM } from "@/data/site";
import { TESTIMONIALS } from "@/data/testimonials";

const HERO_CHECKS = ["Senior-led accounts", "Weekly budget visibility", "Tailored to your market"];

function Hero() {
  const reduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden" aria-label="Introduction">
      <div className="absolute inset-0 bg-grid opacity-70" aria-hidden />
      <Aurora intensity="bold" />

      <div className="container relative grid items-center gap-14 pb-16 pt-32 md:pt-44 lg:grid-cols-[1.05fr_0.95fr] lg:pb-24">
        <div>
          <Reveal y={16}>
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-bold text-primary">
              <Globe2 className="h-3.5 w-3.5" aria-hidden />
              Global digital marketing agency · A unit of Admirable Group
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-6 text-balance font-display text-5xl font-extrabold leading-[1.02] md:text-7xl">
              Most agencies deliver reports. We deliver{" "}
              <span className="relative inline-block">
                <span className="relative z-10">results</span>
                <span
                  className="absolute inset-x-[-2%] bottom-[6%] z-0 h-[32%] -rotate-1 bg-primary"
                  aria-hidden
                />
              </span>
              .
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {COMPANY.description}
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Magnetic className="w-full sm:w-auto">
                <Link
                  to="/contact"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-bold text-primary-foreground transition-all duration-300 hover:shadow-[0_18px_48px_-14px_hsl(45_93%_47%/0.5)] active:scale-[0.98]"
                >
                  Get Free Consultation
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                </Link>
              </Magnetic>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-8 py-4 text-sm font-bold transition-colors duration-300 hover:border-primary hover:text-primary"
              >
                Explore Services
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.32}>
            <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
              {HERO_CHECKS.map((check) => (
                <li key={check} className="flex items-center gap-1.5 text-sm font-semibold text-muted-foreground">
                  <BadgeCheck className="h-4 w-4 text-primary" aria-hidden />
                  {check}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <m.div
          initial={reduced ? false : { opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="relative"
        >
          <Hero3D
            poster={IMAGES.heroAbstract}
            alt="Abstract 3D artwork representing GP Mercatus digital marketing"
            className="aspect-[4/3] w-full rounded-3xl border border-border glow-primary"
          />

          <m.div
            animate={reduced ? undefined : { y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-8 bottom-10 hidden rounded-2xl border border-border bg-card/90 p-4 shadow-2xl shadow-black/10 backdrop-blur sm:block"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 font-display text-sm font-extrabold text-primary">
                4.5x
              </span>
              <div>
                <p className="text-sm font-bold">Average ROAS</p>
                <p className="text-xs text-muted-foreground">Measured, not promised</p>
              </div>
            </div>
          </m.div>

          <m.div
            animate={reduced ? undefined : { y: [0, 10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
            className="absolute -right-6 top-8 hidden rounded-2xl border border-primary/30 bg-primary p-4 text-primary-foreground shadow-2xl shadow-black/15 sm:block"
          >
            <p className="font-display text-2xl font-extrabold leading-none">200+</p>
            <p className="mt-1 text-xs font-bold opacity-80">campaigns delivered</p>
          </m.div>
        </m.div>
      </div>

      <div className="border-y border-border/70 bg-secondary/60">
        <div className="container">
          <div className="mx-auto grid max-w-2xl grid-cols-2 gap-8 py-10 md:py-12">
            {STATS.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.08}>
                <StatCounter value={stat.value} suffix={stat.suffix} label={stat.label} decimals={stat.decimals} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Seo
        title="Digital Marketing Agency in New Delhi, India | GP Mercatus"
        description="GP Mercatus is a full-service digital marketing agency in New Delhi, India, serving clients worldwide — performance marketing, SEO, social media, content, analytics & website development. 200+ campaigns delivered, 4.5x average ROAS. Book a free strategy consultation."
        path="/"
      />

      <Hero />

      {/* Platforms marquee */}
      <section className="py-12 md:py-16" aria-label="Platforms">
        <div className="container">
          <Reveal>
            <p className="mb-7 text-center text-xs font-bold uppercase tracking-[0.24em] text-muted-foreground">
              Campaigns and reporting across every major platform
            </p>
          </Reveal>
          <LogoMarquee />
        </div>
      </section>

      {/* Services */}
      <section className="py-14 md:py-20" aria-labelledby="home-services">
        <div className="container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="What we do"
              title="Seven services. One accountable team."
              description="Performance advertising, SEO, social media, creative, content, analytics and website development — full-service digital marketing under one roof."
            />
            <Reveal delay={0.1} className="shrink-0">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-bold transition-colors hover:border-primary hover:text-primary"
              >
                All services
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 md:mt-14 md:gap-5">
            {SERVICES.map((service, i) => (
              <Reveal key={service.slug} delay={(i % 3) * 0.07}>
                <ServiceCard service={service} index={i} className="h-full" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="relative overflow-hidden py-14 md:py-24" aria-labelledby="home-why">
        <div className="absolute right-0 top-1/4 h-80 w-80 rounded-full bg-primary/5 blur-3xl" aria-hidden />
        <div className="container relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow="Why GP Mercatus"
              title="Built to be accountable"
              description={WEEKLY_CLAIM}
            />
            <Reveal delay={0.15}>
              <Link
                to="/about"
                className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-primary underline-offset-8 transition-all hover:underline"
              >
                More about us
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </Reveal>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {TRUST_POINTS.map((point, i) => (
              <Reveal key={point.title} delay={i * 0.08}>
                <div className="group h-full rounded-2xl border border-border bg-card p-6 transition-colors duration-300 hover:border-primary/40">
                  <span className="font-display text-sm font-extrabold text-primary">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold leading-snug">{point.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{point.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-t border-border/70 py-14 md:py-20" aria-labelledby="home-testimonials">
        <div className="container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Client words"
              title="Don't take our word for it"
            />
            <Reveal delay={0.1} className="shrink-0">
              <Link
                to="/testimonials"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-bold transition-colors hover:border-primary hover:text-primary"
              >
                All testimonials
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Reveal>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((testimonial, i) => (
              <Reveal key={testimonial.name} delay={i * 0.08}>
                <TestimonialCard testimonial={testimonial} className="h-full" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ preview */}
      <section className="py-14 md:py-20" aria-labelledby="home-faq">
        <div className="container grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading
              eyebrow="FAQs"
              title="Questions brands ask us first"
              description="Straight answers about services, platforms and reporting — before you even get on a call."
            />
            <Reveal delay={0.15}>
              <Link
                to="/faqs"
                className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-primary underline-offset-8 hover:underline"
              >
                Browse all FAQs
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <FaqList items={HOME_FAQS} idPrefix="home-faq" />
          </Reveal>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
