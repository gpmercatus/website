import { ArrowRight, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

import { whatsappLink } from "@/data/site";

import { Magnetic } from "./Magnetic";
import { Reveal } from "./Reveal";

type CtaSectionProps = {
  title?: string;
  description?: string;
  primaryLabel?: string;
};

/** High-contrast yellow conversion band reused across pages. */
export function CtaSection({
  title = "Ready to grow? Let's talk.",
  description = "Book a free digital strategy consultation — tell us your market, your audience and your goals.",
  primaryLabel = "Get Free Consultation",
}: CtaSectionProps) {
  return (
    <section className="container pb-20 md:pb-28" aria-label="Contact call to action">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-14 text-primary-foreground md:px-14 md:py-20">
          <div className="absolute inset-0 bg-grid-dark" aria-hidden />
          <div className="absolute inset-0 bg-noise opacity-30 mix-blend-overlay" aria-hidden />
          <div
            className="animate-aurora-a absolute -right-24 -top-24 h-72 w-72 rounded-full bg-black/10 blur-3xl"
            aria-hidden
          />
          <div
            className="animate-aurora-b absolute -left-20 bottom-[-45%] h-72 w-72 rounded-full bg-white/25 blur-3xl"
            aria-hidden
          />
          <div className="relative flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-balance font-display text-3xl font-extrabold leading-[1.05] md:text-5xl">
                {title}
              </h2>
              <p className="mt-4 text-base font-medium text-primary-foreground/75 md:text-lg">{description}</p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row md:flex-col lg:flex-row">
              <Magnetic className="w-full sm:w-auto">
                <Link
                  to="/contact"
                  className="card-shine group inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary-foreground px-7 py-4 text-sm font-bold text-primary transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
                >
                  {primaryLabel}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                </Link>
              </Magnetic>
              <a
                href={whatsappLink("Hi GP Mercatus! I'd like to talk about growing my brand.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-primary-foreground/30 px-7 py-4 text-sm font-bold text-primary-foreground transition-colors duration-300 hover:border-primary-foreground hover:bg-primary-foreground/10"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
