import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import { TiltCard } from "@/components/site/TiltCard";
import type { Service } from "@/data/services";
import { cn } from "@/lib/utils";

export function ServiceCard({ service, index, className }: { service: Service; index: number; className?: string }) {
  return (
    <TiltCard className={cn("h-full", className)}>
      <Link
        to={`/services/${service.slug}`}
        className={cn(
          "card-shine group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-500",
          "hover:border-primary/40 hover:shadow-[0_24px_60px_-28px_hsl(49_100%_51%/0.3)]",
        )}
      >
        <div
          className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/0 blur-3xl transition-colors duration-500 group-hover:bg-primary/15"
          aria-hidden
        />
        <span className="absolute right-5 top-5 font-display text-sm font-bold text-muted-foreground/40 transition-colors group-hover:text-primary/70">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
          <service.icon className="h-5 w-5" aria-hidden />
        </span>
        <h3 className="mt-5 font-display text-lg font-bold leading-snug">{service.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{service.tagline}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary">
          Explore
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </span>
      </Link>
    </TiltCard>
  );
}
