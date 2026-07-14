import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";

import { CtaSection } from "@/components/site/CtaSection";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Seo } from "@/components/site/Seo";
import { SERVICES } from "@/data/services";
import { TRUST_POINTS, WEEKLY_CLAIM } from "@/data/site";
import { breadcrumbJsonLd } from "@/lib/seo";

export default function ServicesPage() {
  return (
    <>
      <Seo
        title="Digital Marketing & Web Development Services | GP Mercatus"
        description="Explore GP Mercatus services: performance marketing (PPC), search engine optimisation, website development, social media marketing, creative strategy & design, content marketing and web analytics & reporting."
        path="/services"
        jsonLd={[breadcrumbJsonLd([{ name: "Services", path: "/services" }])]}
      />

      <PageHero
        eyebrow="Services"
        title="Full-service digital marketing under one roof"
        description="Performance advertising, SEO, website development, social media, creative strategy, content and analytics — tailored to your market, your audience and your goals."
        crumbs={[{ name: "Services", path: "/services" }]}
      />

      <section className="py-14 md:py-20">
        <div className="container grid gap-5 md:grid-cols-2">
          {SERVICES.map((service, i) => (
            <Reveal key={service.slug} delay={(i % 2) * 0.08}>
              <Link
                to={`/services/${service.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-[0_28px_70px_-30px_hsl(45_93%_47%/0.3)] md:p-9"
              >
                <div
                  className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-primary/0 blur-3xl transition-colors duration-500 group-hover:bg-primary/15"
                  aria-hidden
                />
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <service.icon className="h-6 w-6" aria-hidden />
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </span>
                </div>
                <h2 className="mt-6 font-display text-2xl font-bold">{service.name}</h2>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">{service.tagline}</p>
                <ul className="mt-6 grid gap-2 border-t border-border pt-6 sm:grid-cols-2">
                  {service.features.slice(0, 4).map((feature) => (
                    <li key={feature.title} className="flex items-center gap-2 text-sm font-medium text-foreground/80">
                      <Check className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden />
                      {feature.title}
                    </li>
                  ))}
                </ul>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-border/70 bg-secondary/50 py-14 md:py-20">
        <div className="container">
          <SectionHeading
            eyebrow="Why GP Mercatus"
            title="Every service, run the same way"
            description={WEEKLY_CLAIM}
            align="center"
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_POINTS.map((point, i) => (
              <Reveal key={point.title} delay={i * 0.07}>
                <div className="h-full rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40">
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

      <div className="pt-14 md:pt-20">
        <CtaSection
          title="Not sure which service you need?"
          description="Book a free digital strategy consultation — we'll map your goals to the right mix of channels."
        />
      </div>
    </>
  );
}
