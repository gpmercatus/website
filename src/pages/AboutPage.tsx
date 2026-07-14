import { ArrowRight, Compass, Route, Target, Users } from "lucide-react";
import { Link } from "react-router-dom";

import { CtaSection } from "@/components/site/CtaSection";
import { LogoMarquee } from "@/components/site/LogoMarquee";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Seo } from "@/components/site/Seo";
import { StatCounter } from "@/components/site/StatCounter";
import { IMAGES } from "@/data/images";
import { COMPANY, STATS, TRUST_POINTS, WEEKLY_CLAIM } from "@/data/site";
import { breadcrumbJsonLd } from "@/lib/seo";

const VALUE_ICONS = [Target, Compass, Route, Users] as const;

export default function AboutPage() {
  return (
    <>
      <Seo
        title="About GP Mercatus | Digital Marketing Agency in New Delhi, India"
        description="GP Mercatus is a full-service digital marketing agency in New Delhi, India and a unit of Admirable Group — helping brands worldwide grow through performance advertising, SEO, social media, creative strategy and website development."
        path="/about"
        jsonLd={[breadcrumbJsonLd([{ name: "About Us", path: "/about" }])]}
      />

      <PageHero
        eyebrow="About GP Mercatus"
        title="A global marketing agency with one obsession: results."
        description={COMPANY.description}
        crumbs={[{ name: "About Us", path: "/about" }]}
      />

      <section className="py-14 md:py-20">
        <div className="container grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-border">
              <img
                src={IMAGES.heroAbstract}
                alt="Abstract artwork representing GP Mercatus"
                width={1200}
                height={900}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" aria-hidden />
              <div className="absolute bottom-5 left-5 rounded-2xl border border-border bg-card/90 px-5 py-4 backdrop-blur">
                <p className="font-display text-2xl font-extrabold text-primary">A unit of Admirable Group</p>
                <p className="mt-1 text-xs text-muted-foreground">New Delhi, India</p>
              </div>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              eyebrow="Who we are"
              title="Full-service marketing, managed like it's our own money"
            />
            <Reveal delay={0.1}>
              <div className="mt-5 grid gap-4 text-[15px] leading-relaxed text-muted-foreground">
                <p>
                  GP Mercatus is a unit of Admirable Group, based in New Delhi and working with brands
                  worldwide — from startups to enterprises.
                </p>
                <p>
                  We're a full-service digital marketing agency: performance advertising, SEO, social media,
                  creative strategy, content and analytics under one roof — so from awareness to conversion,
                  every stage of your customer journey is managed with precision.
                </p>
                <p>
                  Every account is led by experienced senior strategists, and every week you know exactly
                  where your budget is going and what results it is producing.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-border pt-8">
                {STATS.map((stat) => (
                  <StatCounter
                    key={stat.label}
                    value={stat.value}
                    suffix={stat.suffix}
                    label={stat.label}
                    decimals={stat.decimals}
                  />
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-border/70 bg-secondary/50 py-14 md:py-20">
        <div className="container">
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl border border-primary/25 bg-primary/5 p-8 md:p-10">
                <h2 className="font-display text-2xl font-bold">Our promise</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  Most agencies deliver reports. We deliver results. Every campaign is engineered around
                  measurable outcomes for your business — tailored to your market, your audience and your
                  goals.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="h-full rounded-3xl border border-border bg-card p-8 md:p-10">
                <h2 className="font-display text-2xl font-bold">How we stay accountable</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {WEEKLY_CLAIM} GA4, conversion tracking and custom dashboards make sure reporting reflects
                  reality — not vanity metrics.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="mt-14">
            <SectionHeading eyebrow="How we think" title="What guides every account" align="center" />
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {TRUST_POINTS.map((point, i) => {
                const Icon = VALUE_ICONS[i % VALUE_ICONS.length];
                return (
                  <Reveal key={point.title} delay={i * 0.07}>
                    <div className="h-full rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40">
                      <Icon className="h-6 w-6 text-primary" aria-hidden />
                      <h3 className="mt-4 font-display text-lg font-bold">{point.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{point.description}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container">
          <Reveal>
            <p className="mb-7 text-center text-xs font-bold uppercase tracking-[0.24em] text-muted-foreground">
              Platforms we run campaigns and reporting across
            </p>
          </Reveal>
          <LogoMarquee />
          <Reveal delay={0.1} className="mt-12 text-center">
            <Link
              to="/careers"
              className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 text-sm font-bold transition-colors hover:border-primary hover:text-primary"
            >
              Want to work with us? See careers
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
