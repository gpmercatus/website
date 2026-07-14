import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";

import { SERVICES } from "@/data/services";
import { COMPANY, whatsappLink } from "@/data/site";

const COMPANY_LINKS = [
  { name: "About Us", path: "/about" },
  { name: "Testimonials", path: "/testimonials" },
  { name: "Careers", path: "/careers" },
  { name: "FAQs", path: "/faqs" },
];

const RESOURCE_LINKS = [
  { name: "Contact Us", path: "/contact" },
  { name: "Privacy Policy", path: "/privacy-policy" },
  { name: "Terms & Conditions", path: "/terms" },
];

export function Footer() {
  return (
    <footer className="dark relative overflow-hidden bg-background text-foreground">
      <div className="container relative pb-10 pt-16 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center gap-2.5" aria-label="GP Mercatus — home">
              <img src="/favicon.png" alt="" className="h-10 w-10 rounded-xl border border-border/60" />
              <span className="font-display text-xl font-extrabold tracking-tight">
                GP<span className="text-primary"> Mercatus</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              A full-service digital marketing agency helping brands worldwide grow through performance
              advertising, SEO, social media, creative strategy and website development — a unit of
              Admirable Group.
            </p>
            <ul className="mt-6 grid gap-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                <span>
                  {COMPANY.addressLine}
                  <br />
                  {COMPANY.serviceArea}
                </span>
              </li>
              <li>
                <a href={`tel:${COMPANY.phone}`} className="flex items-center gap-2.5 transition-colors hover:text-primary">
                  <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                  {COMPANY.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2.5 transition-colors hover:text-primary">
                  <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                  {COMPANY.email}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink("Hi GP Mercatus! I'd like to talk about growing my brand.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 transition-colors hover:text-primary"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <nav className="lg:col-span-3" aria-label="Services">
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Services</h3>
            <ul className="mt-5 grid gap-2.5">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="lg:col-span-2" aria-label="Company">
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Company</h3>
            <ul className="mt-5 grid gap-2.5">
              {COMPANY_LINKS.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm text-muted-foreground transition-colors hover:text-primary">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="lg:col-span-3" aria-label="Resources">
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Get in touch</h3>
            <ul className="mt-5 grid gap-2.5">
              {RESOURCE_LINKS.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm text-muted-foreground transition-colors hover:text-primary">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-2xl border border-primary/25 bg-primary/10 p-5">
              <p className="font-display text-sm font-bold">Free digital strategy consultation</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Talk to a senior strategist about your market and goals.
              </p>
              <Link
                to="/contact"
                className="mt-3 inline-flex rounded-full bg-primary px-4 py-2 text-xs font-bold text-primary-foreground transition-transform hover:scale-[1.03]"
              >
                Book a slot
              </Link>
            </div>
          </nav>
        </div>

        <div className="mt-14 border-t border-border/60 pt-6">
          <div className="flex flex-col items-start justify-between gap-3 text-xs text-muted-foreground md:flex-row md:items-center">
            <p>
              © {new Date().getFullYear()} {COMPANY.legalName}. All rights reserved.
            </p>
            <p>Performance Marketing · SEO · Website Development — New Delhi, India</p>
          </div>
        </div>
      </div>

      <div
        className="pointer-events-none select-none overflow-hidden pb-2 text-center font-display text-[16vw] font-extrabold leading-[0.8] text-foreground/[0.03]"
        aria-hidden
      >
        MERCATUS
      </div>
    </footer>
  );
}
