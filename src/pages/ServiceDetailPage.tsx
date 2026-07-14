import { ArrowRight, BadgeCheck, Check, Globe2 } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";

import { CtaSection } from "@/components/site/CtaSection";
import { FaqList } from "@/components/site/FaqList";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Seo } from "@/components/site/Seo";
import { getService, SERVICES } from "@/data/services";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/seo";

const PILLARS = ["Senior-led accounts", "Weekly reporting", "Strategy tailored to your market"];

export default function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getService(slug) : undefined;

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const path = `/services/${service.slug}`;
  const otherServices = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <>
      <Seo
        title={service.seoTitle}
        description={service.metaDescription}
        path={path}
        jsonLd={[
          serviceJsonLd({ name: service.name, description: service.metaDescription, path }),
          breadcrumbJsonLd([
            { name: "Services", path: "/services" },
            { name: service.name, path },
          ]),
          faqJsonLd(service.faqs),
        ]}
      />

      <PageHero
        eyebrow={service.name}
        title={service.h1}
        description={service.intro}
        crumbs={[
          { name: "Services", path: "/services" },
          { name: service.name, path },
        ]}
      >
        <Reveal delay={0.2}>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground transition-all duration-300 hover:shadow-[0_16px_44px_-14px_hsl(45_93%_47%/0.5)] active:scale-[0.98]"
            >
              Get Free Consultation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
            <Link
              to="/testimonials"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-7 py-3.5 text-sm font-bold transition-colors hover:border-primary hover:text-primary"
            >
              What Clients Say
            </Link>
          </div>
        </Reveal>
        <Reveal delay={0.28}>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-border/70 pt-8">
            {PILLARS.map((pillar) => (
              <li key={pillar} className="flex items-center gap-2 text-sm font-bold text-foreground/85">
                <BadgeCheck className="h-4.5 w-4.5 h-[18px] w-[18px] text-primary" aria-hidden />
                {pillar}
              </li>
            ))}
          </ul>
        </Reveal>
      </PageHero>

      {/* Global positioning note */}
      <section className="container pt-12 md:pt-16">
        <Reveal>
          <div className="flex flex-col gap-4 rounded-3xl border border-primary/25 bg-primary/5 p-7 md:flex-row md:items-start md:gap-6 md:p-9">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
              <Globe2 className="h-5 w-5" aria-hidden />
            </span>
            <div>
              <h2 className="font-display text-xl font-bold">A global agency, tailored to your market</h2>
              <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">
                We adapt strategy to your specific audience, industry and competitive landscape — not generic
                templates. From awareness to conversion, every stage of your customer journey is managed with
                precision.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Features */}
      <section className="py-14 md:py-20">
        <div className="container">
          <SectionHeading
            eyebrow="What's included"
            title={`Everything ${service.name.toLowerCase()} should cover`}
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.features.map((feature, i) => (
              <Reveal key={feature.title} delay={(i % 3) * 0.07}>
                <div className="h-full rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40">
                  <span className="font-display text-sm font-extrabold text-primary">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 font-display text-lg font-bold leading-snug">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables + platforms */}
      <section className="border-y border-border/70 bg-secondary/50 py-14 md:py-20">
        <div className="container grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Deliverables" title="What we take care of" />
            <Reveal delay={0.1}>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold">
                    <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <div>
            <SectionHeading eyebrow="Platforms & tools" title="Where this work happens" />
            <Reveal delay={0.1}>
              <div className="mt-8 flex flex-wrap gap-2.5">
                {service.platforms.map((platform) => (
                  <span
                    key={platform}
                    className="rounded-full border border-primary/25 bg-primary/10 px-5 py-2.5 text-sm font-bold text-primary"
                  >
                    {platform}
                  </span>
                ))}
              </div>
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                Platforms are chosen based on your audience and goals — never by habit.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-14 md:py-20">
        <div className="container">
          <SectionHeading eyebrow="How it runs" title="From first call to launch" align="center" />
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {service.steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.08}>
                <div className="relative h-full rounded-2xl border border-border bg-card p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-display text-sm font-extrabold text-primary-foreground">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-t border-border/70 py-14 md:py-20">
        <div className="container grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="FAQs"
            title={`${service.name} questions, answered`}
            description="Still curious? Ask us anything on a free consultation — strategists answer, not salespeople."
          />
          <Reveal delay={0.1}>
            <FaqList items={service.faqs} idPrefix={`svc-${service.slug}`} />
          </Reveal>
        </div>
      </section>

      {/* Other services */}
      <section className="container pb-14 md:pb-20">
        <Reveal>
          <div className="rounded-3xl border border-border bg-card p-7 md:p-9">
            <h2 className="font-display text-xl font-bold">Explore other services</h2>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {otherServices.map((s) => (
                <Link
                  key={s.slug}
                  to={`/services/${s.slug}`}
                  className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
                >
                  {s.name}
                </Link>
              ))}
              <Link
                to="/services"
                className="rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground"
              >
                View all →
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <CtaSection
        title={`Ready to talk about ${service.name.toLowerCase()}?`}
        description="Book a free digital strategy consultation — tell us your market, your audience and your goals."
      />
    </>
  );
}
