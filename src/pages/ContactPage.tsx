import { CalendarClock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { ContactForm } from "@/components/site/ContactForm";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Seo } from "@/components/site/Seo";
import { COMPANY, SITE_URL, whatsappLink } from "@/data/site";
import { breadcrumbJsonLd, type JsonLd } from "@/lib/seo";

const CONTACT_CHANNELS = [
  {
    icon: Phone,
    label: "Call us",
    value: COMPANY.phoneDisplay,
    href: `tel:${COMPANY.phone}`,
    note: "Speak with the team directly",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Chat instantly",
    href: whatsappLink("Hi GP Mercatus! I'd like to talk about growing my brand."),
    note: "Start a conversation in one tap",
  },
  {
    icon: Mail,
    label: "Email",
    value: COMPANY.email,
    href: `mailto:${COMPANY.email}`,
    note: "Best for detailed briefs",
  },
];

const contactJsonLd: JsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "GP Mercatus",
  url: `${SITE_URL}/`,
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: "+91-8800426115",
      email: "support@gpmercatus.in",
      areaServed: "Worldwide",
      availableLanguage: ["English"],
    },
  ],
};

export default function ContactPage() {
  return (
    <>
      <Seo
        title="Contact Us | Digital Marketing Agency in New Delhi — GP Mercatus"
        description="Contact GP Mercatus — digital marketing agency in New Delhi, India serving clients worldwide. Call +91 88004 26115, WhatsApp us or send the form to book a free strategy consultation."
        path="/contact"
        jsonLd={[breadcrumbJsonLd([{ name: "Contact Us", path: "/contact" }]), contactJsonLd]}
      />

      <PageHero
        eyebrow="Contact Us"
        title="Let's talk about your growth"
        description="Tell us your market, your audience and your goals — and book a free digital strategy consultation with a senior strategist."
        crumbs={[{ name: "Contact Us", path: "/contact" }]}
      />

      <section className="py-14 md:py-20">
        <div className="container grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="grid content-start gap-4">
            {CONTACT_CHANNELS.map((channel, i) => (
              <Reveal key={channel.label} delay={i * 0.06}>
                <a
                  href={channel.href}
                  target={channel.href.startsWith("http") ? "_blank" : undefined}
                  rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <channel.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{channel.label}</p>
                    <p className="truncate font-display text-lg font-bold transition-colors group-hover:text-primary">
                      {channel.value}
                    </p>
                    <p className="text-xs text-muted-foreground">{channel.note}</p>
                  </div>
                </a>
              </Reveal>
            ))}

            <Reveal delay={0.2}>
              <div className="rounded-2xl border border-border bg-card p-5">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <MapPin className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Based in</p>
                    <p className="font-display text-lg font-bold">{COMPANY.addressLine}</p>
                    <p className="text-xs text-muted-foreground">{COMPANY.serviceArea}</p>
                  </div>
                </div>
                <div className="mt-4 overflow-hidden rounded-xl border border-border">
                  <iframe
                    title="GP Mercatus — New Delhi, India"
                    src="https://www.google.com/maps?q=New+Delhi,+India&output=embed"
                    className="h-52 w-full"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.26}>
              <div className="flex items-center gap-4 rounded-2xl border border-primary/25 bg-primary/5 p-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <CalendarClock className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="font-display text-base font-bold">Free digital strategy consultation</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Talk to a senior strategist about your market, audience and goals.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="lg:sticky lg:top-28">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
