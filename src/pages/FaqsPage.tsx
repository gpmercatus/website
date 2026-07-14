import { CtaSection } from "@/components/site/CtaSection";
import { FaqList } from "@/components/site/FaqList";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Seo } from "@/components/site/Seo";
import { FAQ_CATEGORIES } from "@/data/faqs";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";

export default function FaqsPage() {
  const allFaqs = FAQ_CATEGORIES.flatMap((c) => c.items);

  return (
    <>
      <Seo
        title="Digital Marketing FAQs — Pricing, Services & Reporting | GP Mercatus"
        description="Frequently asked questions about GP Mercatus: digital marketing pricing, services, platforms, senior-led accounts, weekly reporting and how to start with a free strategy consultation."
        path="/faqs"
        jsonLd={[breadcrumbJsonLd([{ name: "FAQs", path: "/faqs" }]), faqJsonLd(allFaqs)]}
      />

      <PageHero
        eyebrow="FAQs"
        title="Every question, answered before the call"
        description="Services, platforms, reporting and how we work — answered without agency-speak."
        crumbs={[{ name: "FAQs", path: "/faqs" }]}
      />

      <section className="py-14 md:py-20">
        <div className="container grid gap-14">
          {FAQ_CATEGORIES.map((category, i) => (
            <div key={category.category} className="grid gap-6 lg:grid-cols-[0.35fr_0.65fr]">
              <Reveal delay={0.04}>
                <div className="lg:sticky lg:top-28">
                  <span className="font-display text-sm font-extrabold text-primary">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">{category.category}</h2>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="rounded-3xl border border-border bg-card px-6 md:px-8">
                  <FaqList items={category.items} idPrefix={`faq-cat-${i}`} />
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <CtaSection
        title="Question not on the list?"
        description="Ask it directly — on WhatsApp, email or a free call. Strategists answer, not chatbots."
      />
    </>
  );
}
