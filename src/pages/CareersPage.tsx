import { ArrowUpRight, Mail } from "lucide-react";

import { CtaSection } from "@/components/site/CtaSection";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Seo } from "@/components/site/Seo";
import { SERVICES } from "@/data/services";
import { COMPANY } from "@/data/site";
import { breadcrumbJsonLd } from "@/lib/seo";

export default function CareersPage() {
  return (
    <>
      <Seo
        title="Careers | GP Mercatus — Digital Marketing Agency, New Delhi"
        description="Work with GP Mercatus in New Delhi — a senior-led digital marketing team running performance, SEO, web development, social, creative, content and analytics for brands worldwide. Send us your work."
        path="/careers"
        jsonLd={[breadcrumbJsonLd([{ name: "Careers", path: "/careers" }])]}
      />

      <PageHero
        eyebrow="Careers"
        title="Do work that moves real numbers"
        description="GP Mercatus is a senior-led digital marketing team in New Delhi working with brands worldwide. If you care about results more than reports, we'd like to meet you."
        crumbs={[{ name: "Careers", path: "/careers" }]}
      />

      <section className="py-14 md:py-20">
        <div className="container">
          <SectionHeading
            eyebrow="The work"
            title="The disciplines we practice every day"
            description="Our teams work across seven services — strategists, media buyers, SEO specialists, designers, developers, writers and analysts."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, i) => (
              <Reveal key={service.slug} delay={(i % 3) * 0.07}>
                <div className="flex h-full items-start gap-4 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <service.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold leading-snug">{service.name}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{service.tagline}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/70 bg-secondary/50 py-14 md:py-20">
        <div className="container">
          <Reveal>
            <div className="mx-auto max-w-3xl rounded-3xl border border-primary/25 bg-primary/5 p-8 text-center md:p-12">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                <Mail className="h-6 w-6" aria-hidden />
              </span>
              <h2 className="mt-6 font-display text-2xl font-bold md:text-3xl">
                No listings, no black hole — just send your work
              </h2>
              <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
                We're always interested in hearing from talented marketers, strategists, designers, writers
                and analysts. Email your CV with links to work you're proud of.
              </p>
              <a
                href={`mailto:${COMPANY.email}?subject=${encodeURIComponent("Application — GP Mercatus")}&body=${encodeURIComponent("Hi GP Mercatus team,\n\nA little about me and the work I do:\n\nCV / portfolio links:\n")}`}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-bold text-primary-foreground transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
              >
                Apply via {COMPANY.email}
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="pt-14 md:pt-20">
        <CtaSection
          title="Growing a brand instead?"
          description="If you're here as a founder or marketer looking for an agency — let's talk about your goals."
        />
      </div>
    </>
  );
}
