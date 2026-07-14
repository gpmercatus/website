import { CtaSection } from "@/components/site/CtaSection";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Seo } from "@/components/site/Seo";
import { TestimonialCard } from "@/components/site/TestimonialCard";
import { STATS } from "@/data/site";
import { TESTIMONIALS } from "@/data/testimonials";
import { breadcrumbJsonLd } from "@/lib/seo";

export default function TestimonialsPage() {
  return (
    <>
      <Seo
        title="Client Testimonials & Reviews | GP Mercatus — Digital Marketing Agency"
        description="What founders and growth leaders say about working with GP Mercatus digital marketing agency — real client words on performance marketing, strategy and creative."
        path="/testimonials"
        jsonLd={[breadcrumbJsonLd([{ name: "Testimonials", path: "/testimonials" }])]}
      />

      <PageHero
        eyebrow="Testimonials"
        title="Words we didn't write ourselves"
        description="What founders and growth leaders say about working with GP Mercatus."
        crumbs={[{ name: "Testimonials", path: "/testimonials" }]}
      >
        <Reveal delay={0.2}>
          <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-4 border-t border-border/70 pt-8">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <dd className="font-display text-3xl font-extrabold text-primary md:text-4xl">
                  {stat.value}
                  {stat.suffix}
                </dd>
                <dt className="mt-1 text-xs text-muted-foreground">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </PageHero>

      <section className="py-14 md:py-20">
        <div className="container grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((testimonial, i) => (
            <Reveal key={testimonial.name} delay={(i % 3) * 0.06}>
              <TestimonialCard testimonial={testimonial} className="h-full" />
            </Reveal>
          ))}
        </div>
      </section>

      <CtaSection
        title="The next quote here could be yours"
        description="Every engagement starts with one free digital strategy consultation. Yours is a click away."
      />
    </>
  );
}
