import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

import { SERVICES } from "@/data/services";
import { COMPANY } from "@/data/site";
import { cn } from "@/lib/utils";

type MenuId = "services" | "company" | null;

const COMPANY_LINKS = [
  { name: "About Us", path: "/about", description: "A unit of Admirable Group, New Delhi" },
  { name: "Testimonials", path: "/testimonials", description: "What clients say about working with us" },
  { name: "Careers", path: "/careers", description: "Work with a senior-led team" },
  { name: "FAQs", path: "/faqs", description: "Answers before you ask" },
];

const panelMotion = {
  initial: { opacity: 0, y: 10, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: 8, scale: 0.98 },
  transition: { duration: 0.18, ease: "easeOut" as const },
};

export function Header() {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [openMenu, setOpenMenu] = useState<MenuId>(null);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const toggleMenu = useCallback((id: Exclude<MenuId, null>) => {
    setOpenMenu((current) => (current === id ? null : id));
  }, []);

  const navButtonClass = (active: boolean) =>
    cn(
      "flex items-center gap-1 rounded-full px-2.5 py-2 text-sm font-semibold transition-colors duration-200 lg:px-4",
      active ? "text-primary" : "text-foreground/80 hover:text-foreground",
    );

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-xl transition-shadow duration-300",
        scrolled && !mobileOpen && "shadow-[0_10px_30px_-20px_rgba(0,0,0,0.3)]",
      )}
    >
      <div className="container flex h-16 items-center justify-between gap-4 md:h-20">
        <Link to="/" className="flex items-center gap-2.5" aria-label="GP Mercatus — home">
          <img src="/favicon.png" alt="" className="h-9 w-9 rounded-xl border border-border/60" />
          <span className="font-display text-lg font-extrabold tracking-tight lg:text-xl">
            GP<span className="text-primary"> Mercatus</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center md:flex" aria-label="Main" onMouseLeave={() => setOpenMenu(null)}>
          <div className="relative" onMouseEnter={() => setOpenMenu("services")}>
            <button
              type="button"
              className={navButtonClass(openMenu === "services" || location.pathname.startsWith("/services"))}
              onClick={() => toggleMenu("services")}
              aria-expanded={openMenu === "services"}
            >
              Services
              <ChevronDown
                className={cn("h-3.5 w-3.5 transition-transform duration-200", openMenu === "services" && "rotate-180")}
                aria-hidden
              />
            </button>
            <AnimatePresence>
              {openMenu === "services" ? (
                <m.div
                  {...panelMotion}
                  className="absolute -left-24 top-full w-[560px] pt-3 xl:left-1/2 xl:w-[640px] xl:-translate-x-1/2"
                >
                  <div className="overflow-hidden rounded-2xl border border-border bg-popover p-3 shadow-2xl shadow-black/10">
                    <div className="grid grid-cols-2 gap-1">
                      {SERVICES.map((service) => (
                        <Link
                          key={service.slug}
                          to={`/services/${service.slug}`}
                          className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-secondary"
                        >
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                            <service.icon className="h-[18px] w-[18px]" aria-hidden />
                          </span>
                          <span>
                            <span className="block text-sm font-bold">{service.navLabel}</span>
                            <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">
                              {service.tagline}
                            </span>
                          </span>
                        </Link>
                      ))}
                    </div>
                    <Link
                      to="/services"
                      className="mt-2 flex items-center justify-between rounded-xl bg-primary/10 px-4 py-3 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                    >
                      View all services
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  </div>
                </m.div>
              ) : null}
            </AnimatePresence>
          </div>

          <div className="relative" onMouseEnter={() => setOpenMenu("company")}>
            <button
              type="button"
              className={navButtonClass(openMenu === "company")}
              onClick={() => toggleMenu("company")}
              aria-expanded={openMenu === "company"}
            >
              Company
              <ChevronDown
                className={cn("h-3.5 w-3.5 transition-transform duration-200", openMenu === "company" && "rotate-180")}
                aria-hidden
              />
            </button>
            <AnimatePresence>
              {openMenu === "company" ? (
                <m.div {...panelMotion} className="absolute left-1/2 top-full w-72 -translate-x-1/2 pt-3">
                  <div className="overflow-hidden rounded-2xl border border-border bg-popover p-2 shadow-2xl shadow-black/10">
                    {COMPANY_LINKS.map((link) => (
                      <Link
                        key={link.path}
                        to={link.path}
                        className="group flex items-center justify-between rounded-xl px-4 py-3 transition-colors hover:bg-secondary"
                      >
                        <span>
                          <span className="block text-sm font-bold">{link.name}</span>
                          <span className="mt-0.5 block text-xs text-muted-foreground">{link.description}</span>
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition-all group-hover:text-primary group-hover:opacity-100"
                          aria-hidden
                        />
                      </Link>
                    ))}
                  </div>
                </m.div>
              ) : null}
            </AnimatePresence>
          </div>

          <NavLink to="/contact" className={({ isActive }) => navButtonClass(isActive)}>
            Contact
          </NavLink>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${COMPANY.phone}`}
            className="hidden items-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm font-semibold text-foreground/80 transition-colors hover:border-primary hover:text-primary xl:flex"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden />
            {COMPANY.phoneDisplay}
          </a>
          <Link
            to="/contact"
            className="hidden items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground transition-all duration-300 hover:shadow-[0_12px_32px_-10px_hsl(45_93%_47%/0.5)] active:scale-[0.97] md:inline-flex lg:px-5"
          >
            Free Consultation
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-4 text-sm font-bold text-background transition-transform active:scale-[0.96] md:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" aria-hidden /> : <Menu className="h-4 w-4" aria-hidden />}
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {/* Mobile menu — anchored to the header with `absolute` (the header's backdrop-blur
          makes it the containing block, so `fixed` children would collapse to zero height). */}
      <AnimatePresence>
        {mobileOpen ? (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            data-lenis-prevent
            className="absolute inset-x-0 top-full z-40 h-[calc(100dvh-4rem)] overflow-y-auto bg-background md:hidden"
          >
            <div className="container flex min-h-full flex-col pb-10 pt-6">
              <div className="grid gap-8">
                <div>
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">Services</p>
                  <div className="grid gap-1">
                    {SERVICES.map((service) => (
                      <Link
                        key={service.slug}
                        to={`/services/${service.slug}`}
                        className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-[15px] font-semibold text-foreground/90 transition-colors hover:text-primary"
                      >
                        <service.icon className="h-4 w-4 text-primary" aria-hidden />
                        {service.navLabel}
                      </Link>
                    ))}
                    <Link to="/services" className="px-2 py-2.5 text-sm font-bold text-primary">
                      View all services →
                    </Link>
                  </div>
                </div>

                <div>
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">Company</p>
                  <div className="grid grid-cols-2 gap-1">
                    {COMPANY_LINKS.map((link) => (
                      <Link
                        key={link.path}
                        to={link.path}
                        className="rounded-xl px-2 py-2.5 text-[15px] font-semibold text-foreground/90 hover:text-primary"
                      >
                        {link.name}
                      </Link>
                    ))}
                    <Link
                      to="/contact"
                      className="rounded-xl px-2 py-2.5 text-[15px] font-semibold text-foreground/90 hover:text-primary"
                    >
                      Contact
                    </Link>
                  </div>
                </div>
              </div>

              <div className="mt-10 grid gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-bold text-primary-foreground"
                >
                  Get Free Consultation
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <a
                  href={`tel:${COMPANY.phone}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-6 py-4 text-sm font-bold"
                >
                  <Phone className="h-4 w-4" aria-hidden />
                  {COMPANY.phoneDisplay}
                </a>
              </div>
            </div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
