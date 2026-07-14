import { ArrowRight, Home } from "lucide-react";
import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

import { Seo } from "@/components/site/Seo";

const QUICK_LINKS = [
  { name: "Our Services", path: "/services" },
  { name: "Testimonials", path: "/testimonials" },
  { name: "Contact Us", path: "/contact" },
];

export default function NotFound() {
  const location = useLocation();

  useEffect(() => {
    console.error("404: route not found:", location.pathname);
  }, [location.pathname]);

  return (
    <>
      <Seo
        title="Page Not Found | GP Mercatus"
        description="The page you're looking for doesn't exist. Explore GP Mercatus services and testimonials instead."
        path={location.pathname}
        robots="noindex, nofollow"
      />
      <section className="relative flex min-h-[70vh] items-center overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-60" aria-hidden />
        <div className="absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" aria-hidden />
        <div className="container relative py-32 text-center">
          <p className="font-display text-[26vw] font-extrabold leading-none text-stroke-primary md:text-[12rem]">
            404
          </p>
          <h1 className="mt-2 font-display text-2xl font-bold md:text-4xl">This page went off-strategy</h1>
          <p className="mx-auto mt-4 max-w-md text-muted-foreground">
            The page you're looking for was moved, renamed or never existed. Let's get you somewhere useful.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground transition-transform hover:scale-[1.03]"
            >
              <Home className="h-4 w-4" aria-hidden />
              Back to Home
            </Link>
            {QUICK_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="inline-flex items-center gap-1.5 rounded-full border border-border px-6 py-3.5 text-sm font-bold transition-colors hover:border-primary hover:text-primary"
              >
                {link.name}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
