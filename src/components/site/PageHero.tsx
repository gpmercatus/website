import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

import { Aurora } from "./Aurora";
import { Reveal } from "./Reveal";

export type Crumb = { name: string; path: string };

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs?: Crumb[];
  children?: ReactNode;
};

/** Shared inner-page hero with breadcrumbs, headline and atmosphere. */
export function PageHero({ eyebrow, title, description, crumbs, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-border/60">
      <div className="absolute inset-0 bg-grid opacity-60" aria-hidden />
      <Aurora />
      <div className="container relative pb-14 pt-32 md:pb-20 md:pt-44">
        {crumbs && crumbs.length > 0 ? (
          <Reveal y={12}>
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                <li>
                  <Link to="/" className="transition-colors hover:text-primary">
                    Home
                  </Link>
                </li>
                {crumbs.map((crumb, i) => (
                  <li key={crumb.path} className="flex items-center gap-1.5">
                    <ChevronRight className="h-3 w-3" aria-hidden />
                    {i === crumbs.length - 1 ? (
                      <span className="font-semibold text-foreground/80" aria-current="page">
                        {crumb.name}
                      </span>
                    ) : (
                      <Link to={crumb.path} className="transition-colors hover:text-primary">
                        {crumb.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          </Reveal>
        ) : null}

        {eyebrow ? (
          <Reveal y={16}>
            <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-primary">
              <span className="h-px w-8 bg-primary" aria-hidden />
              {eyebrow}
            </p>
          </Reveal>
        ) : null}

        <Reveal delay={0.05}>
          <h1 className="max-w-4xl text-balance font-display text-4xl font-extrabold leading-[1.05] md:text-6xl">
            {title}
          </h1>
        </Reveal>

        {description ? (
          <Reveal delay={0.12}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {description}
            </p>
          </Reveal>
        ) : null}

        {children}
      </div>
    </section>
  );
}
